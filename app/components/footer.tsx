import React from 'react';

export default function Footer() {

return(<footer className="bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            DevMentorDave
          </h3>
          <p className="text-gray-400 mb-6 max-w-md">
            Empowering junior developers to build successful careers through personalized mentorship and real-world guidance.
          </p>
          <div className="flex space-x-4">
            <button className="text-gray-400 hover:text-white transition-colors">Twitter</button>
            <button className="text-gray-400 hover:text-white transition-colors">LinkedIn</button>
            <button className="text-gray-400 hover:text-white transition-colors">GitHub</button>
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Programs</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">1-on-1 Mentorship</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Career Coaching</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Technical Reviews</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Interview Prep</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Free Resources</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-gray-400">
        <p>&copy; 2025 DevMentorDave. All rights reserved. Built with passion for developer success.</p>
      </div>
    </div>
  </footer>);

}