import React from 'react';
import { Link } from 'react-router';
import {
  GraduationCap,
  DollarSign,
  Clock,
  Globe,
  TrendingUp,
  Users,
  Award,
  Shield,
  CheckCircle2,
  ArrowRight,
  Star,
  Briefcase,
  BookOpen,
  BarChart3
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
            <Link to="/how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">
              How It Works
            </Link>
            <Link to="/for-mentors" className="text-slate-900 font-medium text-sm">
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
    <div className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 to-slate-800 overflow-hidden" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-600/20 border border-indigo-500/30 rounded-full mb-6">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-indigo-300 font-medium">Join 5,000+ Expert Mentors</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Share Knowledge.<br />Earn Money.<br />Make Impact.
            </h1>
            
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Turn your expertise into income. Help students worldwide while working on your own schedule—from anywhere.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
              <Link 
                to="/seller-onboarding"
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 text-base font-semibold rounded-lg transition-colors shadow-lg inline-flex items-center space-x-2"
              >
                <span>Become a Mentor</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a 
                href="#how-it-works"
                className="px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 text-white text-base font-medium rounded-lg transition-all"
              >
                Learn How It Works
              </a>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold text-white mb-1">$2M+</p>
                <p className="text-sm text-slate-400">Paid to Mentors</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">50K+</p>
                <p className="text-sm text-slate-400">Students Helped</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">4.9★</p>
                <p className="text-sm text-slate-400">Avg. Rating</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative bg-white rounded-2xl p-8 shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Mentor helping student"
                className="w-full h-auto rounded-lg"
              />
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 border border-slate-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">$65/hr</p>
                    <p className="text-sm text-slate-600">Avg. Earnings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Why Join Section
function WhyJoin() {
  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Competitive Pay',
      description: 'Set your own rates. Top mentors earn $50-$150+ per hour.',
      highlight: 'Avg. $65/hr'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Total Flexibility',
      description: 'Work whenever and wherever you want. No fixed schedules.',
      highlight: '100% Remote'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Reach',
      description: 'Connect with students from top universities worldwide.',
      highlight: '150+ Countries'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Payments',
      description: 'Get paid on time, every time. Protected by escrow system.',
      highlight: 'Payment Guarantee'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Build Your Brand',
      description: 'Grow your reputation and attract more high-paying clients.',
      highlight: 'Profile Analytics'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Recognition',
      description: 'Earn badges and climb leaderboards as you help more students.',
      highlight: 'Expert Status'
    }
  ];

  return (
    <div className="py-20 bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Why Join AcedIt?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join a thriving community of experts who love sharing knowledge and earning great income
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  {benefit.icon}
                </div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full">
                  {benefit.highlight}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-slate-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Onboarding Process Section
function OnboardingProcess() {
  const steps = [
    {
      number: '01',
      title: 'Apply & Verify',
      description: 'Submit your application with degree and credentials',
      details: [
        'Upload your degree certificate',
        'Provide university verification',
        'Pass a quality screening',
        'Review typically takes 24-48 hours'
      ]
    },
    {
      number: '02',
      title: 'Set Up Profile & Gigs',
      description: 'Create your professional profile and service offerings',
      details: [
        'Write your bio and expertise areas',
        'Set your hourly rates',
        'Upload portfolio samples',
        'Define your availability'
      ]
    },
    {
      number: '03',
      title: 'Start Helping & Earning',
      description: 'Connect with students and grow your reputation',
      details: [
        'Receive student requests',
        'Respond and discuss requirements',
        'Deliver quality work on time',
        'Build 5-star reviews'
      ]
    }
  ];

  return (
    <div className="py-20 bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            The Onboarding Process
          </h2>
          <p className="text-lg text-slate-600">
            Getting started is simple. Here's how it works:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-white border border-slate-200 rounded-lg p-8 h-full">
                <div className="text-5xl font-bold text-slate-200 mb-4">{step.number}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 mb-6">
                  {step.description}
                </p>
                <ul className="space-y-2">
                  {step.details.map((detail, detailIdx) => (
                    <li key={detailIdx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow connector (not on last item) */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-slate-300" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Success Stories
function SuccessStories() {
  const stories = [
    {
      name: 'Dr. Jennifer Martinez',
      role: 'PhD Computer Science',
      university: 'Stanford University',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      quote: 'I earn $4,000+ per month helping students while maintaining my research schedule. AcedIt gave me the flexibility I needed.',
      stats: { earnings: '$48K/year', rating: '5.0', students: '120+' }
    },
    {
      name: 'Prof. Ahmed Hassan',
      role: 'Masters in Data Science',
      university: 'MIT',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      quote: 'The platform is incredibly well-designed. I connect with serious students who truly value expert guidance.',
      stats: { earnings: '$3.2K/month', rating: '4.9', students: '85+' }
    },
    {
      name: 'Dr. Lisa Thompson',
      role: 'PhD Applied Mathematics',
      university: 'Oxford University',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      quote: 'I love the escrow system—no payment disputes, just pure focus on helping students excel in their studies.',
      stats: { earnings: '$5.5K/month', rating: '5.0', students: '200+' }
    }
  ];

  return (
    <div className="py-20 bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Success Stories from Our Mentors
          </h2>
          <p className="text-lg text-slate-600">
            Hear from experts who are making an impact while earning great income
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-lg transition-all">
              <div className="p-6">
                {/* Avatar */}
                <div className="flex items-center space-x-4 mb-4">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-slate-900">{story.name}</h3>
                    <p className="text-sm text-slate-600">{story.role}</p>
                    <p className="text-xs text-slate-500">{story.university}</p>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-slate-700 mb-6 italic">
                  "{story.quote}"
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">{story.stats.earnings}</p>
                    <p className="text-xs text-slate-500">Earnings</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900 flex items-center justify-center">
                      {story.stats.rating}
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400 ml-1" />
                    </p>
                    <p className="text-xs text-slate-500">Rating</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-slate-900">{story.stats.students}</p>
                    <p className="text-xs text-slate-500">Students</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Requirements Section
function Requirements() {
  const requirements = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Education',
      items: [
        'Bachelor degree minimum',
        'Master or PhD preferred',
        'Currently enrolled graduate students welcome'
      ]
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Expertise',
      items: [
        'Deep knowledge in your field',
        'Research or teaching experience',
        'Portfolio of previous work'
      ]
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Commitment',
      items: [
        'Respond to students within 24 hours',
        'Deliver quality work on time',
        'Maintain professionalism'
      ]
    }
  ];

  return (
    <div className="py-20 bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Do You Qualify?
          </h2>
          <p className="text-lg text-slate-600">
            We're looking for passionate experts who love to teach and help students succeed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {requirements.map((req, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-lg p-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-6">
                {req.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">
                {req.title}
              </h3>
              <ul className="space-y-3">
                {req.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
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
    <div className="py-20 bg-slate-900" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ready to Start Your Journey?
        </h2>
        <p className="text-xl text-slate-300 mb-10">
          Join thousands of experts earning great income while making a real difference
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link 
            to="/seller-onboarding"
            className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 text-base font-semibold rounded-lg transition-colors shadow-lg inline-flex items-center space-x-2"
          >
            <span>Become a Mentor</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            to="/how-it-works"
            className="px-8 py-4 bg-transparent hover:bg-white/10 border border-white/30 text-white text-base font-medium rounded-lg transition-all"
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main For Mentors Page
export default function ForMentorsPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <Hero />
      <WhyJoin />
      <OnboardingProcess />
      <SuccessStories />
      <Requirements />
      <CTA />
      <Footer />
    </div>
  );
}