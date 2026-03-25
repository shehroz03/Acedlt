import React from 'react';
import { GraduationCap, Briefcase } from 'lucide-react';

interface RoleSelectionPageProps {
  onSelectRole: (role: 'student' | 'mentor') => void;
}

export default function RoleSelectionPage({ onSelectRole }: RoleSelectionPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-slate-50 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <GraduationCap className="w-12 h-12 text-indigo-600" />
            <span className="text-3xl font-bold text-slate-900">AcedIt</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            Welcome to AcedIt!
          </h1>
          <p className="text-lg text-slate-600">
            How do you want to start?
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Student Card */}
          <button
            onClick={() => onSelectRole('student')}
            className="group relative bg-white rounded-2xl border-2 border-slate-200 hover:border-indigo-600 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                <GraduationCap className="w-10 h-10 text-indigo-600 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                I'm a Student
              </h2>
              <p className="text-slate-600 mb-6">
                Browse mentors, get expert help with assignments, and ace your academic goals.
              </p>
              <div className="mt-auto">
                <span className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold group-hover:bg-indigo-700 transition-colors">
                  Get Started
                </span>
              </div>
            </div>
            <div className="absolute top-4 right-4 text-xs font-medium text-slate-400 group-hover:text-indigo-600 transition-colors">
              Popular Choice
            </div>
          </button>

          {/* Mentor Card */}
          <button
            onClick={() => onSelectRole('mentor')}
            className="group relative bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-600 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                <Briefcase className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                I'm a Mentor
              </h2>
              <p className="text-slate-600 mb-6">
                Share your expertise, help students succeed, and earn money doing what you love.
              </p>
              <div className="mt-auto">
                <span className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold group-hover:bg-emerald-700 transition-colors">
                  Start Mentoring
                </span>
              </div>
            </div>
            <div className="absolute top-4 right-4 text-xs font-medium text-slate-400 group-hover:text-emerald-600 transition-colors">
              Earn Money
            </div>
          </button>
        </div>

        {/* Footer Text */}
        <p className="text-center text-sm text-slate-500 mt-8">
          You can always switch between roles later in your profile settings
        </p>
      </div>
    </div>
  );
}
