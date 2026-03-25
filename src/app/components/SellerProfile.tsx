import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  MapPin, 
  Globe, 
  Camera, 
  Edit2, 
  Briefcase, 
  GraduationCap,
  Award,
  Star,
  Clock,
  Calendar,
  CheckCircle2,
  Plus,
  Video,
  ExternalLink,
  X,
  Save,
  Trash2,
  BookOpen,
  ShieldCheck,
  FileText,
  Users,
  TrendingUp
} from 'lucide-react';
import { useUser } from '../context/UserContext';
import SellerDashboardNav from './SellerDashboardNav';

// Types
interface WorkExperience {
  title: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
}

interface Skill {
  name: string;
  level: string;
  icon: string;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
}

interface PortfolioProject {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
}

export default function SellerProfile() {
  const { user } = useUser();

  // State Management
  const [showEditBasicInfo, setShowEditBasicInfo] = useState(false);
  const [showEditTitle, setShowEditTitle] = useState(false);
  const [showEditAbout, setShowEditAbout] = useState(false);
  const [showEditExperience, setShowEditExperience] = useState(false);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [showEditEducation, setShowEditEducation] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);

  // Profile Data States
  const [basicInfo, setBasicInfo] = useState({
    name: 'Shehroz Shafiq',
    username: '@academicmentor_cs',
    location: 'Lahore, Pakistan'
  });

  const [professionalTitle, setProfessionalTitle] = useState(
    'Senior CS Mentor | Expert in Technical Thesis & FYP Implementation'
  );

  const [about, setAbout] = useState(
    'Dedicated to empowering students through academic excellence and technical mentorship. I specialize in guiding university students through complex computer science coursework, including assignment development, FYP implementation, and thesis documentation. With hands-on experience in projects like TourEase (Flutter), SocialVibing (MERN Stack), and ScholarIQ (AI Platform), I provide real-world expertise to help students master both theory and practical application. My mission is to bridge the gap between classroom concepts and industry-ready solutions.'
  );

  const [workExperience, setWorkExperience] = useState<WorkExperience[]>([
    {
      title: 'Academic Project Specialist & CS Mentor',
      company: 'University of Lahore (UOL) - Peer Mentorship',
      duration: 'Jan 2023 - Present',
      location: 'Lahore, Pakistan',
      description: 'Guiding 7th-semester peers and junior students through complex CS curriculum, FYPs, and technical assignments',
      highlights: [
        'Mentored 25+ students in completing their Final Year Projects (FYPs) with distinction grades',
        'Guided students through TourEase implementation: Multi-role booking system using Flutter & Firebase',
        'Assisted in SocialVibing development: Full-stack SaaS platform teaching MERN architecture patterns',
        'Specialized in technical documentation, algorithm design, and code optimization for academic projects',
        'Helped students understand Python automation and data analysis for research projects'
      ]
    }
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    { name: 'Web Application Assignments (React/MERN)', level: 'Expert', icon: '⚛️' },
    { name: 'Mobile App Development (Flutter/React Native)', level: 'Expert', icon: '📱' },
    { name: 'FYP & Thesis Mentorship', level: 'Expert', icon: '🎓' },
    { name: 'Technical Report Writing', level: 'Expert', icon: '📝' },
    { name: 'Algorithm Logic Design', level: 'Expert', icon: '🧮' },
    { name: 'Data Analysis & Research Automation (Python)', level: 'Expert', icon: '🐍' },
    { name: 'Database Design (SQL/NoSQL)', level: 'Expert', icon: '🗄️' },
    { name: 'API Development & Integration', level: 'Expert', icon: '🔌' }
  ]);

  const [education, setEducation] = useState<Education[]>([
    {
      degree: 'Bachelor of Computer Science',
      institution: 'University of Lahore (UOL)',
      year: '7th Semester • Expected 2025 • CGPA: 3.8/4.0'
    }
  ]);

  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProject[]>([
    {
      id: 1,
      title: 'TourEase - Academic Capstone Project',
      category: 'Mobile Development FYP',
      description: 'Multi-role tourism booking platform demonstrating advanced Flutter concepts and Firebase integration',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
      tags: ['Flutter', 'Firebase', 'Google Maps API', 'Multi-Role System']
    },
    {
      id: 2,
      title: 'SocialVibing - Full Stack Assignment',
      category: 'Web Development Portfolio',
      description: 'Complete SaaS platform teaching MERN stack architecture, authentication, and database design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      tags: ['React', 'Node.js', 'MongoDB', 'REST APIs']
    },
    {
      id: 3,
      title: 'ScholarIQ - AI Research Project',
      category: 'Thesis Implementation',
      description: 'AI-powered educational assistant demonstrating machine learning integration and research methodologies',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      tags: ['Python', 'AI/ML', 'OpenAI API', 'Research']
    }
  ]);

  // Temporary form states
  const [tempBasicInfo, setTempBasicInfo] = useState(basicInfo);
  const [tempTitle, setTempTitle] = useState(professionalTitle);
  const [tempAbout, setTempAbout] = useState(about);
  const [tempExperience, setTempExperience] = useState<WorkExperience>({
    title: '',
    company: '',
    duration: '',
    location: '',
    description: '',
    highlights: ['']
  });
  const [tempSkill, setTempSkill] = useState<Skill>({ name: '', level: 'Intermediate', icon: '🎯' });
  const [tempEducation, setTempEducation] = useState<Education>({ degree: '', institution: '', year: '' });
  const [tempProject, setTempProject] = useState<PortfolioProject>({
    id: Date.now(),
    title: '',
    category: '',
    description: '',
    image: '',
    tags: []
  });

  const profileStrength = {
    current: 11,
    total: 12,
    percentage: 92,
    missingItems: ['Academic Verification Certificate']
  };

  // Handler Functions
  const handleSaveBasicInfo = () => {
    setBasicInfo(tempBasicInfo);
    setShowEditBasicInfo(false);
  };

  const handleSaveTitle = () => {
    setProfessionalTitle(tempTitle);
    setShowEditTitle(false);
  };

  const handleSaveAbout = () => {
    setAbout(tempAbout);
    setShowEditAbout(false);
  };

  const handleAddExperience = () => {
    if (tempExperience.title && tempExperience.company) {
      setWorkExperience([...workExperience, tempExperience]);
      setTempExperience({
        title: '',
        company: '',
        duration: '',
        location: '',
        description: '',
        highlights: ['']
      });
      setShowEditExperience(false);
    }
  };

  const handleDeleteExperience = (index: number) => {
    setWorkExperience(workExperience.filter((_, i) => i !== index));
  };

  const handleAddSkill = () => {
    if (tempSkill.name) {
      setSkills([...skills, tempSkill]);
      setTempSkill({ name: '', level: 'Intermediate', icon: '🎯' });
      setShowAddSkill(false);
    }
  };

  const handleDeleteSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleAddEducation = () => {
    if (tempEducation.degree && tempEducation.institution) {
      setEducation([...education, tempEducation]);
      setTempEducation({ degree: '', institution: '', year: '' });
      setShowEditEducation(false);
    }
  };

  const handleDeleteEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const handleAddProject = () => {
    if (tempProject.title && tempProject.description) {
      setPortfolioProjects([...portfolioProjects, { ...tempProject, id: Date.now() }]);
      setTempProject({
        id: Date.now(),
        title: '',
        category: '',
        description: '',
        image: '',
        tags: []
      });
      setShowAddProject(false);
    }
  };

  const handleDeleteProject = (id: number) => {
    setPortfolioProjects(portfolioProjects.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: 'Inter, sans-serif' }}>
      <SellerDashboardNav />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 mt-20">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT SIDEBAR - 30% */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* User Card */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="relative w-full flex justify-center mb-4">
                <div className="relative">
                  <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center ring-4 ring-slate-100">
                    <span className="text-white font-bold text-4xl">SS</span>
                  </div>
                  {/* Online Badge */}
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white"></div>
                  {/* Camera Button */}
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors shadow-md">
                    <Camera className="w-4 h-4 text-slate-700" />
                  </button>
                </div>
              </div>

              <div className="text-center">
                <h2 className="text-xl font-bold text-slate-900 mb-1">{basicInfo.name}</h2>
                <p className="text-sm text-slate-500 mb-3">{basicInfo.username}</p>
                
                <div className="flex items-center justify-center text-sm text-slate-600 mb-4">
                  <MapPin className="w-4 h-4 mr-1.5" />
                  <span>{basicInfo.location}</span>
                </div>

                {/* Edit Button */}
                <button 
                  onClick={() => {
                    setTempBasicInfo(basicInfo);
                    setShowEditBasicInfo(true);
                  }}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium mb-4 flex items-center justify-center mx-auto"
                >
                  <Edit2 className="w-3.5 h-3.5 mr-1" />
                  Edit Info
                </button>

                {/* Academic Verification Badge */}
                <div className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-full text-sm font-semibold text-emerald-700 mb-4">
                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                  UOL Verified
                </div>
              </div>

              {/* Stats Divider */}
              <div className="border-t border-slate-100 pt-4 mt-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-slate-400" />
                    Mentoring since
                  </span>
                  <span className="font-semibold text-slate-900">March 2023</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-slate-400" />
                    Avg. Response
                  </span>
                  <span className="font-semibold text-emerald-600">1 hour</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 flex items-center">
                    <Users className="w-4 h-4 mr-2 text-slate-400" />
                    Students Helped
                  </span>
                  <span className="font-semibold text-indigo-600">25+</span>
                </div>
              </div>
            </div>

            {/* Profile Strength Card */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-slate-900">Profile Strength</h3>
                <span className="text-sm font-semibold text-indigo-600">
                  {profileStrength.current}/{profileStrength.total}
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div 
                    className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${profileStrength.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-500 mt-2">{profileStrength.percentage}% Complete</p>
              </div>

              {/* Missing Item - Academic Verification */}
              <div className="bg-slate-50 border border-slate-100 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start">
                    <ShieldCheck className="w-4 h-4 text-slate-400 mr-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Upload Degree Certificate</p>
                      <p className="text-xs text-slate-500 mt-0.5">Verify your academic credentials</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-2 px-3 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center">
                  <Plus className="w-4 h-4 mr-1.5" />
                  Upload Certificate
                </button>
              </div>
            </div>

            {/* Academic Stats Card */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-indigo-600" />
                Academic Stats
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Projects Completed</span>
                  <span className="font-semibold text-slate-900">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Student Rating</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                    <span className="font-semibold text-slate-900">5.0</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">On-Time Delivery</span>
                  <span className="font-semibold text-emerald-600">98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">FYPs Guided</span>
                  <span className="font-semibold text-indigo-600">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Repeat Students</span>
                  <span className="font-semibold text-slate-900">32</span>
                </div>
              </div>
            </div>

            {/* University Badge */}
            <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-6 shadow-sm text-center">
              <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">University of Lahore</h3>
              <p className="text-sm text-slate-600">Computer Science</p>
              <div className="mt-3 inline-flex items-center px-3 py-1 bg-indigo-100 rounded-full text-xs font-semibold text-indigo-700">
                7th Semester • 3.8 CGPA
              </div>
            </div>

          </div>

          {/* MAIN CONTENT - 70% */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Professional Title Banner */}
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 border border-indigo-500 rounded-xl p-8 shadow-sm text-white">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-3">
                    <GraduationCap className="w-8 h-8 mr-3" />
                    <h1 className="text-3xl font-bold">
                      {professionalTitle}
                    </h1>
                  </div>
                  <p className="text-indigo-100 text-lg">
                    Empowering students to achieve academic excellence through expert guidance and practical mentorship
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setTempTitle(professionalTitle);
                    setShowEditTitle(true);
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <Edit2 className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>

            {/* About Section */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-indigo-600" />
                  About My Mentorship
                </h2>
                <button 
                  onClick={() => {
                    setTempAbout(about);
                    setShowEditAbout(true);
                  }}
                  className="p-2 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4 text-slate-600" />
                </button>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {about}
              </p>

              {/* Key Strengths */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 mr-2" />
                    <h4 className="font-semibold text-slate-900 text-sm">Academic Focus</h4>
                  </div>
                  <p className="text-xs text-slate-600">Specialized in university-level CS curriculum</p>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-2" />
                    <h4 className="font-semibold text-slate-900 text-sm">Proven Results</h4>
                  </div>
                  <p className="text-xs text-slate-600">25+ students achieved distinction grades</p>
                </div>
                <div className="bg-amber-50 border border-amber-100 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 mr-2" />
                    <h4 className="font-semibold text-slate-900 text-sm">Real Projects</h4>
                  </div>
                  <p className="text-xs text-slate-600">Hands-on experience with live implementations</p>
                </div>
                <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mr-2" />
                    <h4 className="font-semibold text-slate-900 text-sm">24/7 Support</h4>
                  </div>
                  <p className="text-xs text-slate-600">Available for urgent assignment queries</p>
                </div>
              </div>
            </div>

            {/* Mentorship Experience - THE CORE */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-indigo-600" />
                  Mentorship Experience
                </h2>
                <button 
                  onClick={() => setShowEditExperience(true)}
                  className="p-2 hover:bg-slate-50 rounded-lg transition-colors flex items-center text-sm text-indigo-600 font-medium"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add New
                </button>
              </div>
              
              {workExperience.map((job, index) => (
                <div key={index} className="relative pl-8 pb-8 last:pb-0">
                  {/* Timeline Line */}
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200"></div>
                  
                  {/* Icon Circle */}
                  <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center border-2 border-white">
                    <GraduationCap className="w-4 h-4 text-emerald-600" />
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">{job.title}</h3>
                        <p className="text-sm text-slate-600 font-medium">{job.company}</p>
                        <div className="flex items-center text-xs text-slate-500 mt-1 space-x-3">
                          <span className="flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            {job.duration}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {job.location}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDeleteExperience(index)}
                        className="p-1.5 hover:bg-white rounded-lg transition-colors text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 font-medium mb-3 bg-white border border-slate-100 rounded-lg px-3 py-2">
                      {job.description}
                    </p>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Student Success Stories:</p>
                      {job.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Academic Skills & Expertise */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-indigo-600" />
                  Academic Expertise
                </h2>
                <button 
                  onClick={() => setShowAddSkill(true)}
                  className="p-2 hover:bg-slate-50 rounded-lg transition-colors flex items-center text-sm text-indigo-600 font-medium"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Skill
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="group relative bg-slate-50 border border-slate-100 rounded-lg p-4 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all"
                  >
                    <button 
                      onClick={() => handleDeleteSkill(index)}
                      className="absolute top-2 right-2 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200"
                    >
                      <X className="w-3 h-3 text-slate-500 hover:text-red-600" />
                    </button>
                    <div className="flex items-start space-x-3">
                      <span className="text-2xl">{skill.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-slate-900 text-sm">{skill.name}</p>
                        </div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2 text-indigo-600" />
                  Education & Credentials
                </h2>
                <button 
                  onClick={() => setShowEditEducation(true)}
                  className="p-2 hover:bg-slate-50 rounded-lg transition-colors flex items-center text-sm text-indigo-600 font-medium"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Education
                </button>
              </div>
              
              {education.map((edu, index) => (
                <div key={index} className="flex items-start space-x-4 bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-lg p-5 mb-3 last:mb-0">
                  <div className="flex-shrink-0 w-14 h-14 bg-white border border-indigo-200 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-7 h-7 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 text-lg mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-slate-600 font-medium mb-2">{edu.institution}</p>
                    <div className="flex items-center text-sm text-slate-500">
                      <Calendar className="w-4 h-4 mr-1.5" />
                      <span>{edu.year}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeleteEducation(index)}
                    className="p-1.5 hover:bg-white rounded-lg transition-colors text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Portfolio Section - Academic Projects */}
            <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-indigo-600" />
                    Sample Academic Projects
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">Real projects I've guided students through</p>
                </div>
                <button 
                  onClick={() => setShowAddProject(true)}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                >
                  <Plus className="w-4 h-4 mr-1.5" />
                  Add Project
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {portfolioProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group bg-slate-50 border border-slate-100 rounded-lg overflow-hidden hover:border-indigo-200 hover:shadow-md transition-all relative"
                  >
                    <button
                      onClick={() => handleDeleteProject(project.id)}
                      className="absolute top-2 right-2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-200"
                    >
                      <Trash2 className="w-4 h-4 text-slate-600 hover:text-red-600" />
                    </button>
                    <div className="relative h-40 overflow-hidden bg-slate-200">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-slate-700">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 mb-1">{project.title}</h3>
                      <p className="text-sm text-slate-600 mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag, idx) => (
                          <span 
                            key={idx}
                            className="px-2 py-0.5 bg-white border border-slate-200 rounded text-xs text-slate-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Start Portfolio Card */}
                <div 
                  onClick={() => setShowAddProject(true)}
                  className="group bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg p-8 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all cursor-pointer flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 bg-white border border-slate-200 rounded-full flex items-center justify-center mb-4 group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-colors">
                    <Plus className="w-8 h-8 text-slate-400 group-hover:text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">Add New Project</h3>
                  <p className="text-sm text-slate-500">Showcase more student success</p>
                </div>
              </div>
            </div>

            {/* Preview Button - For Students View */}
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Preview Your Mentor Profile</h3>
                  <p className="text-sm text-slate-600">See how students will view your profile</p>
                </div>
                <button className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-colors flex items-center shadow-sm">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Preview as Student
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* EDIT MODALS */}
      
      {/* Edit Basic Info Modal */}
      {showEditBasicInfo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Edit Basic Info</h3>
              <button 
                onClick={() => setShowEditBasicInfo(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={tempBasicInfo.name}
                  onChange={(e) => setTempBasicInfo({ ...tempBasicInfo, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Username</label>
                <input
                  type="text"
                  value={tempBasicInfo.username}
                  onChange={(e) => setTempBasicInfo({ ...tempBasicInfo, username: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                <input
                  type="text"
                  value={tempBasicInfo.location}
                  onChange={(e) => setTempBasicInfo({ ...tempBasicInfo, location: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditBasicInfo(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveBasicInfo}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Professional Title Modal */}
      {showEditTitle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Edit Professional Title</h3>
              <button 
                onClick={() => setShowEditTitle(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
                <input
                  type="text"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  placeholder="e.g., Senior CS Mentor | Expert in FYP Implementation"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditTitle(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveTitle}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit About Modal */}
      {showEditAbout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Edit About</h3>
              <button 
                onClick={() => setShowEditAbout(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">About Your Mentorship</label>
                <textarea
                  value={tempAbout}
                  onChange={(e) => setTempAbout(e.target.value)}
                  rows={6}
                  placeholder="Tell students about your expertise and how you can help them..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
                <p className="text-xs text-slate-500 mt-1">{tempAbout.length} characters</p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditAbout(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAbout}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Work Experience Modal */}
      {showEditExperience && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Add Mentorship Experience</h3>
              <button 
                onClick={() => setShowEditExperience(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Position Title*</label>
                  <input
                    type="text"
                    value={tempExperience.title}
                    onChange={(e) => setTempExperience({ ...tempExperience, title: e.target.value })}
                    placeholder="e.g., Academic Mentor"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Institution*</label>
                  <input
                    type="text"
                    value={tempExperience.company}
                    onChange={(e) => setTempExperience({ ...tempExperience, company: e.target.value })}
                    placeholder="e.g., University of Lahore"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Duration</label>
                  <input
                    type="text"
                    value={tempExperience.duration}
                    onChange={(e) => setTempExperience({ ...tempExperience, duration: e.target.value })}
                    placeholder="e.g., Jan 2023 - Present"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={tempExperience.location}
                    onChange={(e) => setTempExperience({ ...tempExperience, location: e.target.value })}
                    placeholder="e.g., Lahore, Pakistan"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  value={tempExperience.description}
                  onChange={(e) => setTempExperience({ ...tempExperience, description: e.target.value })}
                  rows={3}
                  placeholder="Brief description of your mentorship role..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Student Success Stories</label>
                {tempExperience.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => {
                        const newHighlights = [...tempExperience.highlights];
                        newHighlights[idx] = e.target.value;
                        setTempExperience({ ...tempExperience, highlights: newHighlights });
                      }}
                      placeholder="e.g., Helped student achieve A+ in FYP..."
                      className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    {idx > 0 && (
                      <button
                        onClick={() => {
                          const newHighlights = tempExperience.highlights.filter((_, i) => i !== idx);
                          setTempExperience({ ...tempExperience, highlights: newHighlights });
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => setTempExperience({ ...tempExperience, highlights: [...tempExperience.highlights, ''] })}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center mt-2"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Success Story
                </button>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditExperience(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddExperience}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Experience
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Skill Modal */}
      {showAddSkill && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Add Academic Skill</h3>
              <button 
                onClick={() => setShowAddSkill(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Skill Name*</label>
                <input
                  type="text"
                  value={tempSkill.name}
                  onChange={(e) => setTempSkill({ ...tempSkill, name: e.target.value })}
                  placeholder="e.g., Technical Report Writing"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Proficiency Level</label>
                <select
                  value={tempSkill.level}
                  onChange={(e) => setTempSkill({ ...tempSkill, level: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Icon (Emoji)</label>
                <input
                  type="text"
                  value={tempSkill.icon}
                  onChange={(e) => setTempSkill({ ...tempSkill, icon: e.target.value })}
                  placeholder="e.g., 📝, 🎓, 🧮"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddSkill(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddSkill}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Skill
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Education Modal */}
      {showEditEducation && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Add Education</h3>
              <button 
                onClick={() => setShowEditEducation(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Degree*</label>
                <input
                  type="text"
                  value={tempEducation.degree}
                  onChange={(e) => setTempEducation({ ...tempEducation, degree: e.target.value })}
                  placeholder="e.g., Bachelor of Computer Science"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Institution*</label>
                <input
                  type="text"
                  value={tempEducation.institution}
                  onChange={(e) => setTempEducation({ ...tempEducation, institution: e.target.value })}
                  placeholder="e.g., University of Lahore"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Year / Status</label>
                <input
                  type="text"
                  value={tempEducation.year}
                  onChange={(e) => setTempEducation({ ...tempEducation, year: e.target.value })}
                  placeholder="e.g., Expected 2025 • CGPA: 3.8/4.0"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEditEducation(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEducation}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Education
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Portfolio Project Modal */}
      {showAddProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Add Academic Project</h3>
              <button 
                onClick={() => setShowAddProject(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Project Title*</label>
                  <input
                    type="text"
                    value={tempProject.title}
                    onChange={(e) => setTempProject({ ...tempProject, title: e.target.value })}
                    placeholder="e.g., TourEase FYP"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                  <input
                    type="text"
                    value={tempProject.category}
                    onChange={(e) => setTempProject({ ...tempProject, category: e.target.value })}
                    placeholder="e.g., Mobile App FYP, Web Assignment"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description*</label>
                <textarea
                  value={tempProject.description}
                  onChange={(e) => setTempProject({ ...tempProject, description: e.target.value })}
                  rows={3}
                  placeholder="Brief description of the academic project..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={tempProject.image}
                  onChange={(e) => setTempProject({ ...tempProject, image: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Technologies (comma-separated)</label>
                <input
                  type="text"
                  value={tempProject.tags.join(', ')}
                  onChange={(e) => setTempProject({ ...tempProject, tags: e.target.value.split(',').map(tag => tag.trim()) })}
                  placeholder="React, Node.js, MongoDB"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddProject(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProject}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
