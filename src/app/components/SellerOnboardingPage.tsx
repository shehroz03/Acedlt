import React, { useState } from 'react';
import { 
  GraduationCap, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  Upload,
  User,
  BookOpen,
  Award,
  Shield,
  X
} from 'lucide-react';

interface FormData {
  professionalTitle: string;
  bio: string;
  university: string;
  degree: string;
  graduationYear: string;
  skills: string[];
  verificationFiles: string[];
}

interface SellerOnboardingPageProps {
  onComplete: () => void;
  onCancel: () => void;
}

export default function SellerOnboardingPage({ onComplete, onCancel }: SellerOnboardingPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    professionalTitle: '',
    bio: '',
    university: '',
    degree: '',
    graduationYear: '',
    skills: [],
    verificationFiles: []
  });

  const totalSteps = 4;

  const suggestedSkills = [
    'Python', 'Research Paper', 'SPSS', 'Data Analysis', 'Machine Learning',
    'Thesis Writing', 'React', 'Java', 'Statistics', 'Academic Writing',
    'Literature Review', 'R Programming', 'SQL', 'Excel', 'Nursing'
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.professionalTitle.length > 0 && formData.bio.length >= 150;
      case 2:
        return formData.university && formData.degree && formData.graduationYear;
      case 3:
        return formData.skills.length >= 3;
      case 4:
        return true; // Verification is optional
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed() && currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    if (canProceed()) {
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-slate-900">AcedIt</span>
            </div>
            <button
              onClick={onCancel}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className="relative flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      step < currentStep
                        ? 'bg-emerald-500 text-white'
                        : step === currentStep
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {step < currentStep ? <Check className="w-5 h-5" /> : step}
                  </div>
                  <span className="absolute -bottom-6 text-xs text-slate-600 whitespace-nowrap">
                    {step === 1 && 'Profile'}
                    {step === 2 && 'Background'}
                    {step === 3 && 'Skills'}
                    {step === 4 && 'Verification'}
                  </span>
                </div>
                {step < totalSteps && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-colors ${
                      step < currentStep ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          {/* Step 1: Professional Title & Bio */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Tell us about yourself
                  </h2>
                  <p className="text-slate-600">
                    Create a professional profile that stands out
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Professional Title *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Data Science PhD Researcher | Python Expert"
                  value={formData.professionalTitle}
                  onChange={(e) =>
                    setFormData({ ...formData, professionalTitle: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Professional Bio * (Minimum 150 characters)
                </label>
                <textarea
                  placeholder="Describe your expertise, experience, and what makes you a great mentor..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none text-slate-900 resize-none"
                />
                <div className="flex items-center justify-between mt-2">
                  <span
                    className={`text-sm ${
                      formData.bio.length >= 150 ? 'text-emerald-600' : 'text-slate-500'
                    }`}
                  >
                    {formData.bio.length} / 150 characters
                  </span>
                  {formData.bio.length >= 150 && (
                    <span className="flex items-center text-sm text-emerald-600">
                      <Check className="w-4 h-4 mr-1" />
                      Looks good!
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Academic Background */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Academic Background
                  </h2>
                  <p className="text-slate-600">
                    Share your educational credentials
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  University / Institution *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Stanford University"
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Degree *
                </label>
                <select
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none text-slate-900"
                >
                  <option value="">Select your highest degree</option>
                  <option value="bachelor">Bachelor's Degree</option>
                  <option value="master">Master's Degree</option>
                  <option value="phd">PhD</option>
                  <option value="postdoc">Post-Doctoral</option>
                  <option value="professional">Professional Certification</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-2">
                  Graduation Year *
                </label>
                <input
                  type="number"
                  placeholder="e.g., 2020"
                  min="1970"
                  max="2026"
                  value={formData.graduationYear}
                  onChange={(e) =>
                    setFormData({ ...formData, graduationYear: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:border-indigo-500 focus:outline-none text-slate-900"
                />
              </div>
            </div>
          )}

          {/* Step 3: Skills & Expertise */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Skills & Expertise
                  </h2>
                  <p className="text-slate-600">
                    Select at least 3 skills you can mentor in
                  </p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-700 mb-3">
                  Selected: {formData.skills.length} skills
                  {formData.skills.length < 3 && (
                    <span className="text-slate-500 ml-2">
                      (Select at least {3 - formData.skills.length} more)
                    </span>
                  )}
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedSkills.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => handleSkillToggle(skill)}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        formData.skills.includes(skill)
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-600'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {formData.skills.length >= 3 && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start space-x-3">
                  <Check className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-emerald-900">Great selection!</p>
                    <p className="text-sm text-emerald-700">
                      You've selected {formData.skills.length} skills. You can add more anytime.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Verification */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Verification (Optional)
                  </h2>
                  <p className="text-slate-600">
                    Upload documents to get verified and build trust
                  </p>
                </div>
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-indigo-600 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-900 font-medium mb-2">
                  Upload ID or Degree Certificate
                </p>
                <p className="text-sm text-slate-500 mb-4">
                  PDF, JPG, or PNG (Max 5MB)
                </p>
                <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  Choose Files
                </button>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>Why verify?</strong> Verified mentors get a badge, rank higher in
                  search results, and earn 30% more on average.
                </p>
              </div>

              <div className="text-center">
                <button
                  onClick={handleComplete}
                  className="text-slate-600 hover:text-slate-900 text-sm transition-colors"
                >
                  Skip for now
                </button>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 1
                  ? 'text-slate-400 cursor-not-allowed'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
                  canProceed()
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>Continue</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                className="flex items-center space-x-2 px-8 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
              >
                <Check className="w-5 h-5" />
                <span>Complete Setup</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
