/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vote, Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Vote className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">CivicPath</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed text-sm">
              CivicPath is an educational non-profit initiative dedicated to strengthening democracy through transparent and accessible election education.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-widest mb-6 border-b border-gray-200 pb-2">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" className="hover:text-blue-600 transition-colors">Voter Registration Kit</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Constitutional Rights</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Election Law FAQ</a></li>
              <li><a href="#" className="hover:text-blue-600 transition-colors">Teacher Lesson Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 uppercase text-[10px] tracking-widest mb-6 border-b border-gray-200 pb-2">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white border border-gray-200 rounded-xl text-gray-400 hover:text-blue-600 hover:border-blue-200 transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">© 2026 CivicPath Election Education Platform. All rights reserved.</p>
          <div className="flex gap-8">
             <a href="#" className="text-xs text-gray-400 hover:text-gray-900 transition-colors">Privacy Policy</a>
             <a href="#" className="text-xs text-gray-400 hover:text-gray-900 transition-colors">Accessibility Statement</a>
             <a href="#" className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-900 transition-colors">
               <Mail className="w-3 h-3" />
               Contact Support
             </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
