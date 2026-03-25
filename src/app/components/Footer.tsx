import React from 'react';
import { GraduationCap } from 'lucide-react';
import { toast } from 'sonner';

export default function Footer() {
  const footerSections = [
    {
      title: 'Platform',
      links: ['Browse Mentors', 'How It Works', 'Pricing', 'Success Stories', 'Trust & Safety']
    },
    {
      title: 'Categories',
      links: ['Programming', 'Thesis Writing', 'Data Science', 'Statistics', 'Research', 'Engineering']
    },
    {
      title: 'For Mentors',
      links: ['Become a Mentor', 'Mentor Resources', 'Success Tips', 'Earnings', 'Mentor Hub']
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'FAQs', 'Community', 'Report Issue']
    },
    {
      title: 'Legal',
      links: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Academic Integrity']
    }
  ];

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.info('🚀 Coming Soon!', {
      description: 'We are working hard to bring this feature to you. Stay tuned!',
      duration: 3000,
    });
  };

  return (
    <footer className="bg-white border-t border-slate-200 py-16 px-6" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-slate-900 mb-4 text-sm">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      onClick={handleComingSoon}
                      className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-200 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-900">AcedIt</span>
            </div>
            <p className="text-sm text-slate-500">© 2026 AcedIt. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <a href="#" onClick={handleComingSoon} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Privacy</a>
              <a href="#" onClick={handleComingSoon} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Terms</a>
              <a href="#" onClick={handleComingSoon} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
