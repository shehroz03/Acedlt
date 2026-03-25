import React, { useState } from 'react';
import { Link } from 'react-router';
import { GraduationCap, Menu, X } from 'lucide-react';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav 
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200" 
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-7 h-7 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                AcedIt
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/browse-mentors" className="text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors">
                Find Mentors
              </Link>
              <Link to="/how-it-works" className="text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors">
                How It Works
              </Link>
              <Link to="/for-mentors" className="text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors">
                Become a Mentor
              </Link>
            </div>

            {/* Auth Buttons (Desktop) */}
            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-4 py-2 text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Join AcedIt
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-700 hover:text-slate-900"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="px-6 py-4 space-y-3">
              <Link
                to="/browse-mentors"
                className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Find Mentors
              </Link>
              <Link
                to="/how-it-works"
                className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                How It Works
              </Link>
              <Link
                to="/for-mentors"
                className="block px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Become a Mentor
              </Link>
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <button
                  onClick={() => {
                    setIsAuthModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors text-left"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setIsAuthModalOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition-colors text-center"
                >
                  Join AcedIt
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}
