/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ELECTION_TIMELINE } from '../../constants';
import * as Icons from 'lucide-react';
import { ChevronRight, ChevronDown } from 'lucide-react';

export default function JourneyTimeline() {
  const [activeStep, setActiveStep] = useState<string | null>(ELECTION_TIMELINE[0].id);

  return (
    <section id="learning" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Interactive Learning</h2>
          <h3 className="text-4xl font-bold text-gray-900 tracking-tight">The Journey of a Vote</h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From the moment you register to the final result declaration, understand every stage of the democratic process.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 d-none md:block" />

          <div className="space-y-12">
            {ELECTION_TIMELINE.map((step, idx) => {
              const IconComponent = (Icons as any)[step.icon.split('-').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join('')] || Icons.HelpCircle;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 w-full text-center md:text-left">
                    <div className={`p-8 rounded-3xl bg-white border border-gray-100 shadow-sm group cursor-pointer transition-all hover:shadow-md ${activeStep === step.id ? 'ring-2 ring-blue-500' : ''}`}
                      onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-2xl ${activeStep === step.id ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'} group-hover:scale-110 transition-transform`}>
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                      </div>
                      <p className="text-gray-600 mb-4">{step.description}</p>
                      
                      <AnimatePresence>
                        {activeStep === step.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-3 pt-4 border-t border-gray-100">
                              {step.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-4 flex justify-end">
                         {activeStep === step.id ? <ChevronDown className="w-5 h-5 text-gray-400" /> : <ChevronRight className="w-5 h-5 text-gray-400" /> }
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 w-10 h-10 rounded-full bg-white border-4 border-blue-600 shadow-xl hidden md:flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-600">{idx + 1}</span>
                  </div>

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
