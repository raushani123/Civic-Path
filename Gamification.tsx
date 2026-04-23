/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, CheckCircle2, TrendingUp, Users, DollarSign } from 'lucide-react';

export default function Gamification() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'result'>('start');
  const [budget, setBudget] = useState(100);
  const [trust, setTrust] = useState(50);
  const [outreach, setOutreach] = useState(0);

  const decisions = [
    {
      id: 1,
      scenario: "Your opponent is spreading misinformation about your health. How do you respond?",
      options: [
        { text: "Launch a counter-smear campaign", cost: 20, trustEffect: -15, outreachEffect: 10 },
        { text: "Release official medical records and ignore it", cost: 5, trustEffect: 20, outreachEffect: 2 },
        { text: "Hold a public town hall to address concerns", cost: 15, trustEffect: 15, outreachEffect: 15 }
      ]
    },
    {
      id: 2,
      scenario: "A major corporation offers a massive undisclosed donation in exchange for future favors.",
      options: [
        { text: "Accept the donation quietly", cost: -50, trustEffect: -30, outreachEffect: 20 },
        { text: "Politely refuse and stick to public funding", cost: 0, trustEffect: 25, outreachEffect: 5 },
        { text: "Whistleblow and report the illegal offer", cost: 5, trustEffect: 40, outreachEffect: -5 }
      ]
    }
  ];

  const [currentDecision, setCurrentDecision] = useState(0);

  const handleDecision = (opt: any) => {
    setBudget(prev => prev - opt.cost);
    setTrust(prev => Math.min(100, Math.max(0, prev + opt.trustEffect)));
    setOutreach(prev => Math.min(100, prev + opt.outreachEffect));
    
    if (currentDecision < decisions.length - 1) {
      setCurrentDecision(currentDecision + 1);
    } else {
      setGameState('result');
    }
  };

  return (
    <section id="gamification" className="py-24 bg-blue-600 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 px-4">
          <h2 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-3">Gamification</h2>
          <h3 className="text-4xl font-bold text-white tracking-tight">Election Strategy Simulator</h3>
          <p className="mt-4 text-lg text-blue-100 max-w-2xl mx-auto">
            Test your ethics and strategy. Can you win the election while maintaining public trust?
          </p>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            {gameState === 'start' && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center space-y-8"
              >
                <div className="inline-flex p-5 rounded-3xl bg-blue-50 text-blue-600 mb-4">
                  <TrendingUp className="w-12 h-12" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">Become a Campaign Manager</h4>
                <p className="text-gray-600 max-w-md mx-auto">
                  You have a limited budget and must make tough calls. Balance your resources, outreach, and most importantly, public trust.
                </p>
                <button
                  onClick={() => setGameState('playing')}
                  className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  Enter Campaign Mode
                </button>
              </motion.div>
            )}

            {gameState === 'playing' && (
              <motion.div
                key="playing"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-10"
              >
                {/* Stats Bar */}
                <div className="grid grid-cols-3 gap-4 pb-8 border-b border-gray-100">
                  <div className="flex flex-col items-center">
                    <DollarSign className="w-5 h-5 text-green-500 mb-1" />
                    <span className="text-xs font-bold text-gray-400 uppercase">Budget</span>
                    <span className="text-lg font-bold text-gray-900">{budget}k</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Users className="w-5 h-5 text-blue-500 mb-1" />
                    <span className="text-xs font-bold text-gray-400 uppercase">Outreach</span>
                    <span className="text-lg font-bold text-gray-900">{outreach}%</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <ShieldAlert className="w-5 h-5 text-amber-500 mb-1" />
                    <span className="text-xs font-bold text-gray-400 uppercase">Public Trust</span>
                    <span className="text-lg font-bold text-gray-900">{trust}%</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <span className="text-blue-600 font-bold text-sm uppercase tracking-widest">Scenario {currentDecision + 1}</span>
                  <h4 className="text-2xl font-bold text-gray-900 leading-tight">
                    {decisions[currentDecision].scenario}
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {decisions[currentDecision].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleDecision(opt)}
                        className="p-6 text-left rounded-2xl border-2 border-gray-100 hover:border-blue-500 hover:bg-blue-50/30 transition-all group"
                      >
                        <p className="font-semibold text-gray-800 group-hover:text-blue-700">{opt.text}</p>
                        <div className="mt-3 flex gap-4 text-[10px] items-center">
                           <span className="bg-gray-100 px-2 py-1 rounded text-gray-500 font-bold uppercase tracking-tighter">Cost: {opt.cost}k</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {gameState === 'result' && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8"
              >
                <div className="inline-flex p-5 rounded-3xl bg-green-50 text-green-600 mb-4">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="text-3xl font-extrabold text-gray-900">Campaign Concluded!</h4>
                <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto">
                    <div className="bg-gray-50 p-6 rounded-3xl">
                        <span className="block text-2xl font-bold text-gray-900">{trust}%</span>
                        <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Integrity Rank</span>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-3xl">
                        <span className="block text-2xl font-bold text-gray-900">{outreach}%</span>
                        <span className="text-xs text-gray-500 uppercase font-bold tracking-widest">Victory Odds</span>
                    </div>
                </div>
                <p className="text-gray-600 max-w-md mx-auto">
                  {trust > 60 ? "You've built a solid reputation of integrity! This legacy will last beyond the election." : "Your strategy focused more on winning than trust. Be careful of your public image."}
                </p>
                <button
                  onClick={() => {
                      setGameState('start');
                      setBudget(100);
                      setTrust(50);
                      setOutreach(0);
                      setCurrentDecision(0);
                  }}
                  className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                >
                  Play Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
