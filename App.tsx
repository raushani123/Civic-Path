/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import JourneyTimeline from './components/sections/JourneyTimeline';
import EligibilityQuiz from './components/sections/EligibilityQuiz';
import BallotSimulator from './components/sections/BallotSimulator';
import Gamification from './components/sections/Gamification';
import Transparency from './components/sections/Transparency';
import AIChatbot from './components/support/AIChatbot';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        id="scroll-progress"
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <JourneyTimeline />
        
        <BallotSimulator />
        
        <EligibilityQuiz />
        
        <Gamification />
        
        <Transparency />

        {/* Call to Action Section */}
        <section id="support" className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Ready to make your voice heard?</h3>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Democracy works best when everyone participates. Explore our resources, 
              find your polling station, and stay informed with CivicPath.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-gray-900 text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-black transition-all">
                Download Voter Kit (PDF)
              </button>
              <button className="bg-white text-gray-900 border border-gray-200 px-8 py-3.5 rounded-2xl font-bold hover:bg-gray-50 transition-all">
                Volunteer as Educator
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      {/* AI Assistant */}
      <AIChatbot />
    </div>
  );
}
