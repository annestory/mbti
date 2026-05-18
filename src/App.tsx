/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronRight, RefreshCcw, Sparkles, CheckCircle2 } from 'lucide-react';
import { questions, mbtiResults, type MBTIResult } from './data.ts';

type AppState = 'START' | 'QUESTION' | 'RESULT';

export default function App() {
  const [state, setState] = useState<AppState>('START');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  });

  const progress = useMemo(() => {
    return ((currentIdx + 1) / questions.length) * 100;
  }, [currentIdx]);

  const handleAnswer = (type: string) => {
    setAnswers(prev => ({ ...prev, [type]: prev[type] + 1 }));
    
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setState('RESULT');
    }
  };

  const result: MBTIResult | null = useMemo(() => {
    if (state !== 'RESULT') return null;
    
    const mbti = [
      answers.E >= answers.I ? 'E' : 'I',
      answers.S >= answers.N ? 'S' : 'N',
      answers.T >= answers.F ? 'T' : 'F',
      answers.J >= answers.P ? 'J' : 'P'
    ].join('');
    
    return mbtiResults[mbti] || mbtiResults['ENFP']; // Fallback
  }, [state, answers]);

  const reset = () => {
    setState('START');
    setCurrentIdx(0);
    setAnswers({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-12 font-sans transition-colors duration-500 overflow-x-hidden">
      {/* Decorative blobs from Design HTML style */}
      <div className="fixed top-0 right-0 w-[30rem] h-[30rem] bg-rose-50 rounded-full -mr-40 -mt-40 opacity-40 blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[20rem] h-[20rem] bg-pink-50 rounded-full -ml-20 -mb-20 opacity-30 blur-3xl pointer-events-none" />

      <div className={`w-full ${state === 'RESULT' ? 'max-w-5xl' : 'max-w-md'} flex flex-col relative z-10`}>
        
        {/* Header - shown during questions/results */}
        <header className="px-4 sm:px-8 pt-4 pb-6 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-400 rounded-full flex items-center justify-center shadow-sm text-white">
                <Heart size={20} className="fill-current" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-800">
                {state === 'RESULT' ? '테스트 분석 완료' : '연애 성향 테스트'}
              </h1>
            </div>
            {state === 'RESULT' && (
              <span className="text-rose-400 font-semibold px-4 py-1 bg-white rounded-full text-xs sm:text-sm border border-rose-100 shadow-sm animate-bounce">
                분석 완료
              </span>
            )}
          </div>
          
          {/* Progress Bar Container - matches Professional Polish style */}
          <AnimatePresence>
            {state === 'QUESTION' && (
              <div className="w-full h-3 bg-white border border-slate-100 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-rose-200 to-rose-400"
                />
              </div>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {state === 'START' && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[40px] shadow-2xl shadow-rose-100/50 border border-white p-10 flex flex-col items-center text-center space-y-10 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-bl-full -mr-8 -mt-8 opacity-50" />
                
                <div className="relative">
                  <div className="absolute -inset-4 bg-rose-200 rounded-full blur-xl opacity-30 animate-pulse" />
                  <div className="relative w-24 h-24 bg-rose-100 rounded-3xl flex items-center justify-center text-rose-500 shadow-inner">
                    <Heart size={48} className="fill-current" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h2 className="text-4xl font-extrabold tracking-tight text-slate-800 leading-tight">
                    나의 숨겨진 <br />
                    <span className="text-rose-400 font-black">연애 MBTI</span>
                  </h2>
                  <p className="text-slate-400 text-lg leading-relaxed max-w-[20ch]">
                    심리학을 기반으로 한 12가지 문항으로 발견하는 나의 연애 스타일
                  </p>
                </div>

                <button
                  id="start-button"
                  onClick={() => setState('QUESTION')}
                  className="w-full bg-rose-400 hover:bg-rose-500 text-white font-bold py-5 rounded-full transition-all duration-300 shadow-xl shadow-rose-200 flex items-center justify-center space-x-2 text-xl active:scale-95 cursor-pointer"
                >
                  <span>테스트 시작하기</span>
                  <ChevronRight size={24} />
                </button>
              </motion.div>
            )}

            {state === 'QUESTION' && (
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[40px] shadow-2xl shadow-rose-100/50 border border-white p-10 flex flex-col items-center text-center space-y-12 relative"
              >
                <div className="absolute top-0 left-0 w-24 h-24 bg-rose-50 rounded-br-full -ml-4 -mt-4 opacity-50" />
                
                <div className="space-y-4 relative">
                  <span className="bg-rose-50 text-rose-400 font-bold px-4 py-1 rounded-full text-xs tracking-widest uppercase">
                    Question {currentIdx + 1}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 leading-tight break-keep">
                    {questions[currentIdx].text}
                  </h2>
                </div>

                <div className="w-full space-y-4">
                  {questions[currentIdx].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(option.type)}
                      className="w-full p-6 sm:p-8 text-left bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-rose-100 border border-slate-100 hover:border-rose-200 text-slate-700 font-bold rounded-[32px] transition-all duration-300 group active:scale-[0.98] cursor-pointer"
                    >
                      <div className="flex items-center space-x-5">
                        <div className="w-10 h-10 rounded-2xl bg-white flex-shrink-0 flex items-center justify-center text-rose-400 font-black text-lg shadow-sm border border-slate-100 group-hover:bg-rose-400 group-hover:text-white transition-colors">
                          {i === 0 ? 'A' : 'B'}
                        </div>
                        <span className="text-lg leading-snug break-keep">{option.text}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {state === 'RESULT' && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col lg:flex-row gap-8 items-stretch"
              >
                {/* Result Card - Main Info */}
                <div className="flex-[1.5] bg-white rounded-[40px] shadow-2xl shadow-rose-100/50 border border-white p-8 sm:p-12 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-rose-50 rounded-bl-full -mr-10 -mt-10 opacity-60 pointer-events-none" />
                  
                  <div className="mb-8 relative">
                    <span className="text-rose-400 font-black tracking-widest text-2xl uppercase">{result.type}</span>
                    <h2 className="text-4xl sm:text-5xl font-black text-slate-800 mt-2 leading-tight break-keep">
                      {result.title.split(' ').map((word, i) => (
                        <span key={i} className={i === result.title.split(' ').length - 1 ? "text-rose-400" : ""}>
                          {word}{' '}
                          {i === 1 && <br />}
                        </span>
                      ))}
                    </h2>
                  </div>

                  <p className="text-lg sm:text-xl leading-relaxed text-slate-500 mb-10 break-keep">
                    {result.description}
                  </p>

                  <div className="space-y-4">
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <p className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <Sparkles size={18} className="text-rose-400" />
                        당신의 연애 키워드
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.traits.map((trait, idx) => (
                          <span 
                            key={idx}
                            className="px-4 py-2 bg-white rounded-xl text-sm font-bold text-slate-600 border border-white shadow-sm"
                          >
                            #{trait.replace(/ /g, '')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sidebar Info - Match Details */}
                <div className="flex-1 flex flex-col gap-6">
                  {/* Best Match Card */}
                  <div className="bg-emerald-50 rounded-[32px] p-8 border border-emerald-100 flex-1 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-100/30 rounded-bl-full -mr-6 -mt-6" />
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider">BEST MATCH</span>
                      </div>
                      <h3 className="text-3xl font-black text-slate-800 mb-2">{result.bestMatch}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        {mbtiResults[result.bestMatch]?.description.split('.')[0]}. 당신과 완벽한 호흡을 자랑합니다.
                      </p>
                    </div>
                    <div className="flex justify-end mt-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-emerald-100">🌿</div>
                    </div>
                  </div>

                  {/* Worst Match Card */}
                  <div className="bg-rose-50 rounded-[32px] p-8 border border-rose-100 flex-1 flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100/30 rounded-bl-full -mr-6 -mt-6" />
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-rose-100 text-rose-500 rounded-full text-xs font-bold uppercase tracking-wider">CAUTION</span>
                      </div>
                      <h3 className="text-3xl font-black text-slate-800 mb-2">{result.worstMatch}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        {mbtiResults[result.worstMatch]?.description.split('.')[0]}. 가끔은 서로의 차이를 인정하는 노력이 필요해요.
                      </p>
                    </div>
                    <div className="flex justify-end mt-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-rose-100">🛡️</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <button 
                      className="flex-1 py-5 bg-rose-400 hover:bg-rose-500 text-white rounded-full font-black text-lg shadow-xl shadow-rose-200 transition-all active:scale-95 cursor-pointer"
                      onClick={() => alert('결과가 복사되었습니다!')}
                    >
                      결과 공유하기
                    </button>
                    <button 
                      onClick={reset}
                      className="w-16 h-16 bg-white hover:bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center text-2xl transition-all shadow-sm active:scale-95 cursor-pointer"
                    >
                      <RefreshCcw size={24} className="text-slate-700" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
      
      <footer className="mt-12 text-slate-400 text-sm font-medium flex items-center gap-2 relative z-10">
        <span>© 2026 Psychology Lab x Love Lab</span>
      </footer>
    </div>
  );
}
