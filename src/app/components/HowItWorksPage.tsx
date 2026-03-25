import React from 'react';
import { Link } from 'react-router';
import {
  GraduationCap,
  Search,
  MessageSquare,
  Shield,
  CheckCircle2,
  FileCheck,
  CreditCard,
  Lock,
  Award,
  Clock,
  RefreshCw,
  Users
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Footer from './Footer';

// Navbar Component
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-semibold text-slate-900">AcedIt</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/browse-mentors" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              Browse Mentors
            </Link>
            <Link to="/how-it-works" className="text-slate-900 font-medium text-sm">
              How It Works
            </Link>
            <Link to="/for-mentors" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              For Mentors
            </Link>
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              Sign In
            </button>
            <button className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors">
              Join AcedIt
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <div className="pt-32 pb-16 bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6 leading-tight">
          How AcedIt Works
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Your trusted path to academic success. Get expert help in four simple steps with complete peace of mind.
        </p>
      </div>
    </div>
  );
}

// Step Component
function Step({ 
  number, 
  icon, 
  title, 
  description, 
  details,
  isLast = false 
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
  isLast?: boolean;
}) {
  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Icon Circle */}
        <div className="flex-shrink-0">
          <div className="relative">
            <div className="w-20 h-20 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <div className="text-white">
                {icon}
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white text-sm font-bold">
              {number}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">
            {title}
          </h3>
          <p className="text-lg text-slate-600 mb-4">
            {description}
          </p>
          <ul className="space-y-2">
            {details.map((detail, idx) => (
              <li key={idx} className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Connector Line */}
      {!isLast && (
        <div className="hidden md:block absolute left-10 top-20 w-0.5 h-24 bg-slate-200" />
      )}
    </div>
  );
}

// Steps Section
function StepsSection() {
  const steps = [
    {
      icon: <Search className="w-10 h-10" />,
      title: 'Find Your Expert',
      description: 'Search and filter through thousands of verified mentors',
      details: [
        'Browse by subject, university, rating, or price',
        'Read verified reviews from real students',
        'Check mentor availability and response time',
        'Preview their qualifications and experience'
      ]
    },
    {
      icon: <MessageSquare className="w-10 h-10" />,
      title: 'Discuss & Secure',
      description: 'Chat directly with mentors before you commit',
      details: [
        'Start a free 1-on-1 conversation',
        'Share your requirements and deadlines',
        'Get a personalized quote and timeline',
        'Escrow payment protection—your money stays safe'
      ]
    },
    {
      icon: <FileCheck className="w-10 h-10" />,
      title: 'Quality Check',
      description: 'Review work before accepting final delivery',
      details: [
        'Request drafts to track progress',
        'Unlimited revisions within scope',
        'Plagiarism reports included',
        'Direct feedback and improvements'
      ]
    },
    {
      icon: <CheckCircle2 className="w-10 h-10" />,
      title: 'Release Payment',
      description: 'Approve work to release payment to your mentor',
      details: [
        'Payment held securely until you\'re satisfied',
        'Only release when work meets standards',
        'Leave a review to help other students',
        'Money-back guarantee if not satisfied'
      ]
    }
  ];

  return (
    <div className="py-20 bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="space-y-24">
          {steps.map((step, idx) => (
            <Step
              key={idx}
              number={idx + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              details={step.details}
              isLast={idx === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Trust Features
function TrustFeatures() {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Escrow Protection',
      description: 'Your payment is held securely until you approve the final work. Complete peace of mind.'
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: 'Verified Experts',
      description: 'Every mentor undergoes degree verification and background checks before joining.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Guarantee',
      description: 'Not satisfied? Get unlimited revisions or your money back—no questions asked.'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Our customer support team is always available to help resolve any issues.'
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: 'Plagiarism Reports',
      description: 'Every submission includes a detailed originality report for your confidence.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Real Reviews',
      description: 'Read authentic feedback from students who have worked with each mentor.'
    }
  ];

  return (
    <div className="py-20 bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Your Safety is Our Priority
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We've built AcedIt with multiple layers of protection to ensure you can focus on learning, not worrying.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-all">
              <div className="flex justify-center mb-4 text-indigo-600">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2 text-center">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// FAQ Section
function FAQ() {
  const faqs = [
    {
      question: 'Is my payment secure?',
      answer: 'Absolutely. We use bank-level encryption and escrow protection. Your payment is held securely until you approve the final work.'
    },
    {
      question: 'What if I\'m not satisfied with the work?',
      answer: 'You can request unlimited revisions within the original scope. If you\'re still not satisfied, we offer a full money-back guarantee.'
    },
    {
      question: 'Are the mentors really verified?',
      answer: 'Yes! Every mentor goes through degree verification, background checks, and a quality review process before joining AcedIt.'
    },
    {
      question: 'How long does it take to find a mentor?',
      answer: 'Most students find their perfect mentor within 5 minutes. Many mentors respond within an hour.'
    },
    {
      question: 'Can I communicate with mentors before hiring?',
      answer: 'Yes! You can start a free conversation with any mentor to discuss your requirements before making any commitment.'
    },
    {
      question: 'Is this service available worldwide?',
      answer: 'Yes! AcedIt connects students and mentors globally. We support multiple currencies and time zones.'
    }
  ];

  return (
    <div className="py-20 bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about how AcedIt works
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-slate-600">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// CTA Section
function CTA() {
  return (
    <div className="py-20 bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-slate-600 mb-10">
          Join thousands of students achieving excellence with expert mentorship
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link 
            to="/browse-mentors"
            className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white text-base font-medium rounded-lg transition-colors shadow-sm"
          >
            Find Your Mentor Now
          </Link>
          <Link 
            to="/"
            className="px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 text-base font-medium rounded-lg transition-all"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main How It Works Page
export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <Hero />
      <StepsSection />
      <TrustFeatures />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
