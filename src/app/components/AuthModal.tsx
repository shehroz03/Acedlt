import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { X, CheckCircle, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useUser } from '../context/UserContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup';
  onToggleMode: () => void;
}

export default function AuthModal({ isOpen, onClose, mode, onToggleMode }: AuthModalProps) {
  const navigate = useNavigate();
  const { login } = useUser();

  // Scroll lock effect
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Handle mock login
  const handleLogin = () => {
    // Mock login with default credentials
    login('shehroz@acedit.com', 'password123');
    onClose();
    // Navigate to browse mentors page (buying mode)
    navigate('/browse-mentors');
  };

  if (!isOpen) return null;

  const benefits = [
    'Vetted PhD Mentors',
    'Secure Escrow Payments',
    '24/7 Academic Support'
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Backdrop with blur */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex h-full max-h-[90vh]">
          {/* Left Side - Visual (Hidden on Mobile) */}
          <div className="hidden lg:flex lg:w-[40%] relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-12 flex-col justify-between overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }} />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-white mb-8 leading-tight">
                Excellence<br />starts here
              </h2>

              {/* Benefits List */}
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white/90 text-base">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Image */}
            <div className="relative z-10 mt-8">
              <div className="relative w-full h-48 rounded-xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Students collaborating"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="w-full lg:w-[60%] relative flex flex-col">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 sm:p-12">
              <div className="max-w-md mx-auto">
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">
                    {mode === 'signin' ? 'Sign in to AcedIt' : 'Join AcedIt'}
                  </h2>
                  <p className="text-slate-600">
                    {mode === 'signin' 
                      ? 'Welcome back! Please sign in to continue' 
                      : 'Create your account and start your academic journey'}
                  </p>
                </div>

                {/* Social Login Buttons */}
                <div className="space-y-3 mb-6">
                  {/* Google */}
                  <button 
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center space-x-3 px-6 py-3.5 bg-white border-2 border-slate-200 hover:border-slate-300 hover:shadow-md text-slate-700 rounded-lg font-medium transition-all hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  {/* Apple */}
                  <button 
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center space-x-3 px-6 py-3.5 bg-white border-2 border-slate-200 hover:border-slate-300 hover:shadow-md text-slate-700 rounded-lg font-medium transition-all hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    <span>Continue with Apple</span>
                  </button>

                  {/* Facebook */}
                  <button 
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center space-x-3 px-6 py-3.5 bg-white border-2 border-slate-200 hover:border-slate-300 hover:shadow-md text-slate-700 rounded-lg font-medium transition-all hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <span>Continue with Facebook</span>
                  </button>
                </div>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-slate-500 font-medium">OR</span>
                  </div>
                </div>

                {/* Email/Username Button */}
                <button 
                  onClick={handleLogin}
                  className="w-full flex items-center justify-center space-x-3 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-all hover:-translate-y-0.5 shadow-lg hover:shadow-xl mb-6"
                >
                  <Mail className="w-5 h-5" />
                  <span>Continue with email</span>
                </button>

                {/* Footer Toggle */}
                <div className="text-center">
                  <p className="text-slate-600 text-sm">
                    {mode === 'signin' ? "Not a member? " : "Already have an account? "}
                    <button
                      onClick={onToggleMode}
                      className="text-slate-900 font-semibold hover:text-indigo-600 transition-colors"
                    >
                      {mode === 'signin' ? 'Join now' : 'Sign in'}
                    </button>
                  </p>
                </div>

                {/* Terms Notice */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <p className="text-xs text-slate-500 text-center leading-relaxed">
                    By continuing, you agree to AcedIt's{' '}
                    <a href="#" className="text-slate-700 hover:text-slate-900 underline">Terms of Service</a>
                    {' '}and acknowledge you've read our{' '}
                    <a href="#" className="text-slate-700 hover:text-slate-900 underline">Privacy Policy</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}