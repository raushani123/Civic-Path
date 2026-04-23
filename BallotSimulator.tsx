/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Fingerprint, CheckCircle2, Info, AlertCircle } from 'lucide-react';

export default function BallotSimulator() {
  const [step, setStep] = useState<'intro' | 'voting' | 'verifying' | 'success'>('intro');
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);

  const candidates = [
    { id: 1, name: "Alpha Party", icon: "☀️", color: "bg-amber-500" },
    { id: 2, name: "Beta Alliance", icon: "🌙", color: "bg-blue-500" },
    { id: 3, name: "Gamma Coalition", icon: "🌱", color: "bg-green-500" },
    { id: 4, name: "NOTA", icon: "❌", color: "bg-gray-400" },
  ];

  const handleVote = () => {
    if (selectedCandidate === null) return;
    setStep('verifying');
    setTimeout(() => setStep('success'), 2000);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Practice Tool</h2>
          <h3 className="text-3xl font-bold text-gray-900">Virtual Ballot Simulator</h3>
          <p className="mt-4 text-gray-600">A safe environment to practice using a digital voting machine before polling day.</p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden">
          {/* Mock EVM Header */}
          <div className="bg-gray-800 p-4 border-b border-gray-700 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Control Unit Ready</span>
            </div>
            <div className="flex gap-1">
              <div className="w-3 h-1 bg-gray-600 rounded-full" />
              <div className="w-3 h-1 bg-gray-600 rounded-full" />
            </div>
          </div>

          <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {step === 'intro' && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="text-center space-y-6"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-blue-50 text-blue-600">
                    <Fingerprint className="w-12 h-12" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Ready to practice?</h4>
                  <p className="text-gray-500 text-sm max-w-xs mx-auto">
                    Practice selecting your candidate and confirming your vote. This data is not recorded.
                  </p>
                  <button
                    onClick={() => setStep('voting')}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                  >
                    Start Simulation
                  </button>
                </motion.div>
              )}

              {step === 'voting' && (
                <motion.div
                  key="voting"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 gap-3">
                    {candidates.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCandidate(c.id)}
                        className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                          selectedCandidate === c.id 
                          ? 'border-blue-600 bg-blue-50' 
                          : 'border-gray-100 hover:border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                           <span className="text-2xl">{c.icon}</span>
                           <span className="font-bold text-gray-800">{c.name}</span>
                        </div>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          selectedCandidate === c.id ? c.color : 'bg-gray-200'
                        }`}>
                          {selectedCandidate === c.id && <div className="w-3 h-3 rounded-full bg-white animate-ping" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  
                  <div className="pt-6 flex justify-center">
                    <button
                      onClick={handleVote}
                      disabled={selectedCandidate === null}
                      className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg"
                    >
                      Cast Vote
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'verifying' && (
                <motion.div
                  key="verifying"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center space-y-8"
                >
                  <div className="relative">
                     <div className="w-24 h-24 rounded-full border-4 border-gray-100 border-t-blue-600 animate-spin mx-auto" />
                     <div className="absolute inset-0 flex items-center justify-center font-bold text-blue-600">
                        {Math.floor(Math.random() * 9000 + 1000)}
                     </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-gray-900">Encrypting Vote...</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">VVPAT Slip Printing</p>
                  </div>
                  <div className="bg-amber-50 p-4 rounded-xl flex gap-3 text-amber-700 text-left text-sm max-w-xs mx-auto">
                    <Info className="w-5 h-5 shrink-0" />
                    <p>In a real election, the VVPAT slip would be visible through a glass window for 7 seconds.</p>
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <div className="inline-flex p-4 rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="w-16 h-16" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-gray-900">Vote Cast Successfully!</h4>
                    <p className="text-gray-500 text-sm">
                      Thank you for practicing. Remember, your vote is your secret.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setStep('intro');
                      setSelectedCandidate(null);
                    }}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Try Again
                  </button>
                  <div className="pt-8 border-t border-gray-100">
                     <div className="flex items-center justify-center gap-2 text-rose-500 bg-rose-50 p-3 rounded-xl">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-tight">Never disclose your actual vote to anyone</span>
                     </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
