/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ELIGIBILITY_QUESTIONS } from '../../constants';
import { CheckCircle, XCircle, ChevronRight, RefreshCcw } from 'lucide-react';

export default function EligibilityQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (value: boolean) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (currentStep < ELIGIBILITY_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const isEligible = answers.every(a => a === true);

  const reset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsFinished(false);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-16 text-white overflow-hidden relative">
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
          
          <div className="relative z-10">
            {!isFinished ? (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <span className="text-blue-400 font-bold text-sm uppercase tracking-widest">Voter Eligibility Quiz</span>
                  <span className="text-gray-500 text-sm font-mono">{currentStep + 1} / {ELIGIBILITY_QUESTIONS.length}</span>
                </div>
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                  >
                    <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                      {ELIGIBILITY_QUESTIONS[currentStep].question}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button
                        onClick={() => handleAnswer(true)}
                        className="group flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left"
                      >
                        <span className="text-xl font-semibold">Yes</span>
                        <ChevronRight className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => handleAnswer(false)}
                        className="group flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-left"
                      >
                        <span className="text-xl font-semibold">No</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / ELIGIBILITY_QUESTIONS.length) * 100}%` }}
                    className="bg-blue-500 h-full"
                  />
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8 py-10"
              >
                {isEligible ? (
                  <>
                    <div className="inline-flex p-4 rounded-full bg-green-500/20 text-green-400 mb-4">
                      <CheckCircle className="w-16 h-16" />
                    </div>
                    <h3 className="text-4xl font-extrabold">You are likely eligible!</h3>
                    <p className="text-gray-400 text-lg max-w-md mx-auto">
                      Based on your answers, you meet the primary criteria for voting. 
                      Make sure to register with your local election board.
                    </p>
                  </>
                ) : (
                  <>
                    <div className="inline-flex p-4 rounded-full bg-red-500/20 text-red-400 mb-4">
                      <XCircle className="w-16 h-16" />
                    </div>
                    <h3 className="text-4xl font-extrabold">Eligibility requirements not met</h3>
                    <p className="text-gray-400 text-lg max-w-md mx-auto">
                      You might not be eligible to vote just yet. Most countries require you to be a 
                      citizen and of a certain age (usually 18+).
                    </p>
                  </>
                )}

                <div className="pt-8">
                  <button
                    onClick={reset}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
