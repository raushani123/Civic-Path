/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, FileText, Award, Scale } from 'lucide-react';

const CANDIDATES = [
  {
    name: "Alex Rivera",
    party: "Progressive Union",
    education: "Master of Public Policy, Harvard",
    focus: ["Climate Resilience", "Digital Privacy", "Healthcare Reform"],
    record: "Former City Councillor with 92% attendance.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Dr. Sarah Chen",
    party: "Economic Liberty",
    education: "PhD in Economics, Stanford",
    focus: ["Tax Simplification", "Small Business Support", "Trade Modernization"],
    record: "Authored 3 national papers on fiscal responsibility.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export default function Transparency() {
  return (
    <section id="transparency" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Transparency & Data</h2>
          <h3 className="text-4xl font-bold text-gray-900 tracking-tight">Candidate Profile Comparison</h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Democratizing information. View and compare candidate affidavits and stated goals side-by-side.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CANDIDATES.map((candidate, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-[3rem] p-8 md:p-10 border border-gray-100 flex flex-col md:flex-row gap-8"
            >
              <div className="shrink-0 flex flex-col items-center gap-4">
                <img 
                  src={candidate.image} 
                  alt={candidate.name} 
                  className="w-32 h-32 rounded-3xl object-cover ring-4 ring-white shadow-xl shadow-gray-200"
                />
                <div className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                  {candidate.party}
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">{candidate.name}</h4>
                  <p className="text-sm text-gray-500 font-medium mt-1 uppercase tracking-tight flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {candidate.education}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-3 h-3 text-blue-500" />
                        Key Objectives
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {candidate.focus.map((item, i) => (
                        <span key={i} className="bg-white px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                     <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <FileText className="w-3 h-3 text-blue-500" />
                        Historical Record
                    </h5>
                    <p className="text-sm text-gray-600 leading-relaxed italic">
                      "{candidate.record}"
                    </p>
                  </div>
                </div>

                <button className="w-full mt-4 flex items-center justify-center gap-2 bg-white border border-gray-200 px-6 py-3 rounded-2xl text-sm font-bold text-gray-900 hover:bg-gray-100 transition-all">
                   View Full Affidavit
                   <Scale className="w-4 h-4 text-blue-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Transparency Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gray-900 rounded-[2rem] p-8 text-center text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4 text-left">
              <div className="p-4 bg-white/10 rounded-2xl">
                <Award className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h4 className="font-bold text-xl">Official Data Sourced</h4>
                <p className="text-sm text-gray-400">All data is fetched from the Election Commission Open Data Portal.</p>
              </div>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
              Explore Constituency Map
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Minimal missing component for the icon
function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
