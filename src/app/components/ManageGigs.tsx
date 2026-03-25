import React, { useState } from 'react';
import { 
  Plus, 
  BookOpen, 
  Edit2, 
  Trash2, 
  MoreVertical, 
  Pause, 
  Play,
  DollarSign,
  Clock,
  Image as ImageIcon,
  Upload,
  X,
  ChevronRight,
  Save,
  Tag,
  FileText,
  HelpCircle,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import SellerDashboardNav from './SellerDashboardNav';

// Types
interface Gig {
  id: string;
  thumbnail: string;
  title: string;
  price: number;
  status: 'active' | 'paused';
  orders: number;
  rating: number;
  category: string;
}

interface PricingPackage {
  name: 'Basic' | 'Standard' | 'Premium';
  description: string;
  price: number;
  deliveryTime: number;
  revisions: number;
  features: {
    sourceCode: boolean;
    detailedExplanation: boolean;
    plagiarismReport: boolean;
    videoWalkthrough: boolean;
  };
}

interface FAQ {
  question: string;
  answer: string;
}

interface GigFormData {
  title: string;
  category: string;
  tags: string[];
  pricing: {
    basic: PricingPackage;
    standard: PricingPackage;
    premium: PricingPackage;
  };
  description: string;
  faqs: FAQ[];
  images: string[];
  thumbnail: string;
}

export default function ManageGigs() {
  const [gigs, setGigs] = useState<Gig[]>([
    {
      id: '1',
      thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      title: 'I will guide you through your MERN stack FYP implementation',
      price: 50,
      status: 'active',
      orders: 23,
      rating: 5.0,
      category: 'Web Development'
    },
    {
      id: '2',
      thumbnail: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
      title: 'I will write clean logic for your React assignment with documentation',
      price: 35,
      status: 'active',
      orders: 18,
      rating: 4.9,
      category: 'Coding Assignments'
    }
  ]);

  const [showWizard, setShowWizard] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [editingGigId, setEditingGigId] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState<GigFormData>({
    title: 'I will ',
    category: '',
    tags: [],
    pricing: {
      basic: {
        name: 'Basic',
        description: 'Simple solution logic explanation',
        price: 0,
        deliveryTime: 3,
        revisions: 1,
        features: {
          sourceCode: true,
          detailedExplanation: false,
          plagiarismReport: false,
          videoWalkthrough: false
        }
      },
      standard: {
        name: 'Standard',
        description: 'Full code/paper with comments',
        price: 0,
        deliveryTime: 5,
        revisions: 2,
        features: {
          sourceCode: true,
          detailedExplanation: true,
          plagiarismReport: false,
          videoWalkthrough: false
        }
      },
      premium: {
        name: 'Premium',
        description: 'Detailed explanation + video walkthrough',
        price: 0,
        deliveryTime: 7,
        revisions: 3,
        features: {
          sourceCode: true,
          detailedExplanation: true,
          plagiarismReport: true,
          videoWalkthrough: true
        }
      }
    },
    description: '',
    faqs: [],
    images: [],
    thumbnail: ''
  });

  const [newTag, setNewTag] = useState('');
  const [newFAQ, setNewFAQ] = useState({ question: '', answer: '' });

  const categories = [
    'Thesis Writing',
    'Coding Assignments',
    'Data Analysis',
    'Research Papers',
    'FYP Implementation',
    'Algorithm Design',
    'Mobile Development',
    'Web Development'
  ];

  const steps = [
    { id: 0, name: 'Overview', icon: BookOpen },
    { id: 1, name: 'Pricing', icon: DollarSign },
    { id: 2, name: 'Description', icon: FileText },
    { id: 3, name: 'FAQ', icon: HelpCircle },
    { id: 4, name: 'Gallery', icon: ImageIcon }
  ];

  // Handlers
  const handleCreateGig = () => {
    setFormData({
      title: 'I will ',
      category: '',
      tags: [],
      pricing: {
        basic: {
          name: 'Basic',
          description: 'Simple solution logic explanation',
          price: 0,
          deliveryTime: 3,
          revisions: 1,
          features: {
            sourceCode: true,
            detailedExplanation: false,
            plagiarismReport: false,
            videoWalkthrough: false
          }
        },
        standard: {
          name: 'Standard',
          description: 'Full code/paper with comments',
          price: 0,
          deliveryTime: 5,
          revisions: 2,
          features: {
            sourceCode: true,
            detailedExplanation: true,
            plagiarismReport: false,
            videoWalkthrough: false
          }
        },
        premium: {
          name: 'Premium',
          description: 'Detailed explanation + video walkthrough',
          price: 0,
          deliveryTime: 7,
          revisions: 3,
          features: {
            sourceCode: true,
            detailedExplanation: true,
            plagiarismReport: true,
            videoWalkthrough: true
          }
        }
      },
      description: '',
      faqs: [],
      images: [],
      thumbnail: ''
    });
    setEditingGigId(null);
    setCurrentStep(0);
    setShowWizard(true);
  };

  const handleEditGig = (gigId: string) => {
    setEditingGigId(gigId);
    // Load existing gig data here
    setCurrentStep(0);
    setShowWizard(true);
    setOpenDropdown(null);
  };

  const handleToggleStatus = (gigId: string) => {
    setGigs(gigs.map(gig => 
      gig.id === gigId 
        ? { ...gig, status: gig.status === 'active' ? 'paused' : 'active' }
        : gig
    ));
    setOpenDropdown(null);
  };

  const handleDeleteGig = (gigId: string) => {
    setGigs(gigs.filter(gig => gig.id !== gigId));
    setOpenDropdown(null);
  };

  const handleAddTag = () => {
    if (newTag.trim() && formData.tags.length < 5) {
      setFormData({ ...formData, tags: [...formData.tags, newTag.trim()] });
      setNewTag('');
    }
  };

  const handleRemoveTag = (index: number) => {
    setFormData({ ...formData, tags: formData.tags.filter((_, i) => i !== index) });
  };

  const handleAddFAQ = () => {
    if (newFAQ.question.trim() && newFAQ.answer.trim()) {
      setFormData({ ...formData, faqs: [...formData.faqs, newFAQ] });
      setNewFAQ({ question: '', answer: '' });
    }
  };

  const handleRemoveFAQ = (index: number) => {
    setFormData({ ...formData, faqs: formData.faqs.filter((_, i) => i !== index) });
  };

  const handleSaveGig = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (editingGigId) {
      // Update existing gig
      setGigs(gigs.map(gig => 
        gig.id === editingGigId 
          ? { ...gig, title: formData.title, price: formData.pricing.basic.price }
          : gig
      ));
    } else {
      // Create new gig
      const newGig: Gig = {
        id: Date.now().toString(),
        thumbnail: formData.thumbnail || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
        title: formData.title,
        price: formData.pricing.basic.price,
        status: 'active',
        orders: 0,
        rating: 0,
        category: formData.category
      };
      setGigs([...gigs, newGig]);
    }
    
    setIsLoading(false);
    setShowWizard(false);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: // Overview
        return formData.title.length > 10 && formData.category && formData.tags.length > 0;
      case 1: // Pricing
        return formData.pricing.basic.price > 0;
      case 2: // Description
        return formData.description.length >= 120;
      case 3: // FAQ
        return true; // Optional
      case 4: // Gallery
        return true; // Optional
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      <SellerDashboardNav />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 mt-20">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Manage Gigs</h1>
            <p className="text-slate-600">Create and manage your academic services</p>
          </div>
          {gigs.length > 0 && (
            <button 
              onClick={handleCreateGig}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center shadow-sm"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create a New Gig
            </button>
          )}
        </div>

        {/* Empty State */}
        {gigs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-10 h-10 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Start Your Mentorship Journey</h2>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              You have no active gigs yet. Start by creating a service to help students achieve academic excellence.
            </p>
            <button 
              onClick={handleCreateGig}
              className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex items-center mx-auto shadow-lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create a New Gig
            </button>
          </div>
        ) : (
          /* Active State - Gigs Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gigs.map((gig) => (
              <div 
                key={gig.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img 
                    src={gig.thumbnail} 
                    alt={gig.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <div className="relative">
                      <button 
                        onClick={() => setOpenDropdown(openDropdown === gig.id ? null : gig.id)}
                        className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white transition-colors shadow-md"
                      >
                        <MoreVertical className="w-4 h-4 text-slate-700" />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdown === gig.id && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-xl z-[100]">
                          <button
                            onClick={() => handleEditGig(gig.id)}
                            className="w-full px-4 py-2.5 text-left hover:bg-slate-50 flex items-center text-sm text-slate-700 transition-colors"
                          >
                            <Edit2 className="w-4 h-4 mr-3 text-slate-500" />
                            Edit Gig
                          </button>
                          <button
                            onClick={() => handleToggleStatus(gig.id)}
                            className="w-full px-4 py-2.5 text-left hover:bg-slate-50 flex items-center text-sm text-slate-700 transition-colors border-t border-slate-100"
                          >
                            {gig.status === 'active' ? (
                              <>
                                <Pause className="w-4 h-4 mr-3 text-slate-500" />
                                Pause Gig
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 mr-3 text-slate-500" />
                                Activate Gig
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteGig(gig.id)}
                            className="w-full px-4 py-2.5 text-left hover:bg-red-50 flex items-center text-sm text-red-600 transition-colors border-t border-slate-100"
                          >
                            <Trash2 className="w-4 h-4 mr-3" />
                            Delete Gig
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      gig.status === 'active' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {gig.status === 'active' ? 'Active' : 'Paused'}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-1">{gig.category}</p>
                      <h3 className="font-semibold text-slate-900 leading-snug line-clamp-2">
                        {gig.title}
                      </h3>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-600">{gig.orders} orders</span>
                      {gig.rating > 0 && (
                        <span className="flex items-center text-amber-600">
                          ★ {gig.rating}
                        </span>
                      )}
                    </div>
                    <div className="text-lg font-bold text-slate-900">
                      ${gig.price}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Gig Creation Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl max-w-5xl w-full my-8">
            
            {/* Header */}
            <div className="border-b border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  {editingGigId ? 'Edit Gig' : 'Create a New Gig'}
                </h2>
                <button 
                  onClick={() => setShowWizard(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-slate-600" />
                </button>
              </div>

              {/* Steps Navigation */}
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center flex-1">
                    <button
                      onClick={() => setCurrentStep(step.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        currentStep === step.id
                          ? 'bg-indigo-100 text-indigo-700'
                          : currentStep > step.id
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <step.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{step.name}</span>
                    </button>
                    {index < steps.length - 1 && (
                      <ChevronRight className="w-4 h-4 text-slate-300 mx-2" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="p-8 max-h-[60vh] overflow-y-auto">
              
              {/* Step 0: Overview */}
              {currentStep === 0 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Gig Title*
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder='I will guide you through your MERN stack FYP'
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      {formData.title.length} characters (minimum 10)
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Academic Category*
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900"
                    >
                      <option value="">Select a category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Search Tags* (up to 5)
                    </label>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                        placeholder="e.g., Python, Research, SPSS"
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900"
                        disabled={formData.tags.length >= 5}
                      />
                      <button
                        onClick={handleAddTag}
                        disabled={formData.tags.length >= 5}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-slate-300"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium flex items-center"
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                          <button
                            onClick={() => handleRemoveTag(index)}
                            className="ml-2 hover:text-indigo-900"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Pricing */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-slate-900 mb-2 flex items-center">
                      <AlertCircle className="w-5 h-5 mr-2 text-indigo-600" />
                      Academic Pricing Strategy
                    </h3>
                    <p className="text-sm text-slate-600">
                      Structure your packages to reflect different levels of academic support. Students often need varying degrees of guidance.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {/* Basic Package */}
                    <div className="border-2 border-slate-200 rounded-lg p-5">
                      <h4 className="font-bold text-slate-900 mb-4">Basic</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                          <input
                            type="text"
                            value={formData.pricing.basic.description}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                basic: { ...formData.pricing.basic, description: e.target.value }
                              }
                            })}
                            placeholder="Simple solution logic"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Price ($)*</label>
                          <input
                            type="number"
                            value={formData.pricing.basic.price || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                basic: { ...formData.pricing.basic, price: Number(e.target.value) }
                              }
                            })}
                            placeholder="25"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Delivery (Days)</label>
                          <input
                            type="number"
                            value={formData.pricing.basic.deliveryTime}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                basic: { ...formData.pricing.basic, deliveryTime: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Revisions</label>
                          <input
                            type="number"
                            value={formData.pricing.basic.revisions}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                basic: { ...formData.pricing.basic, revisions: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-200">
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.basic.features.sourceCode}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  basic: {
                                    ...formData.pricing.basic,
                                    features: { ...formData.pricing.basic.features, sourceCode: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Source Code
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.basic.features.detailedExplanation}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  basic: {
                                    ...formData.pricing.basic,
                                    features: { ...formData.pricing.basic.features, detailedExplanation: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Detailed Explanation
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.basic.features.plagiarismReport}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  basic: {
                                    ...formData.pricing.basic,
                                    features: { ...formData.pricing.basic.features, plagiarismReport: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Plagiarism Report
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Standard Package */}
                    <div className="border-2 border-indigo-300 rounded-lg p-5 bg-indigo-50/30">
                      <h4 className="font-bold text-slate-900 mb-4">Standard</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                          <input
                            type="text"
                            value={formData.pricing.standard.description}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                standard: { ...formData.pricing.standard, description: e.target.value }
                              }
                            })}
                            placeholder="Full code with comments"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Price ($)</label>
                          <input
                            type="number"
                            value={formData.pricing.standard.price || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                standard: { ...formData.pricing.standard, price: Number(e.target.value) }
                              }
                            })}
                            placeholder="50"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Delivery (Days)</label>
                          <input
                            type="number"
                            value={formData.pricing.standard.deliveryTime}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                standard: { ...formData.pricing.standard, deliveryTime: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Revisions</label>
                          <input
                            type="number"
                            value={formData.pricing.standard.revisions}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                standard: { ...formData.pricing.standard, revisions: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-200">
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.standard.features.sourceCode}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  standard: {
                                    ...formData.pricing.standard,
                                    features: { ...formData.pricing.standard.features, sourceCode: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Source Code
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.standard.features.detailedExplanation}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  standard: {
                                    ...formData.pricing.standard,
                                    features: { ...formData.pricing.standard.features, detailedExplanation: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Detailed Explanation
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.standard.features.plagiarismReport}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  standard: {
                                    ...formData.pricing.standard,
                                    features: { ...formData.pricing.standard.features, plagiarismReport: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Plagiarism Report
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Premium Package */}
                    <div className="border-2 border-slate-200 rounded-lg p-5">
                      <h4 className="font-bold text-slate-900 mb-4">Premium</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Description</label>
                          <input
                            type="text"
                            value={formData.pricing.premium.description}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                premium: { ...formData.pricing.premium, description: e.target.value }
                              }
                            })}
                            placeholder="Complete solution + video"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Price ($)</label>
                          <input
                            type="number"
                            value={formData.pricing.premium.price || ''}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                premium: { ...formData.pricing.premium, price: Number(e.target.value) }
                              }
                            })}
                            placeholder="100"
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Delivery (Days)</label>
                          <input
                            type="number"
                            value={formData.pricing.premium.deliveryTime}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                premium: { ...formData.pricing.premium, deliveryTime: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">Revisions</label>
                          <input
                            type="number"
                            value={formData.pricing.premium.revisions}
                            onChange={(e) => setFormData({
                              ...formData,
                              pricing: {
                                ...formData.pricing,
                                premium: { ...formData.pricing.premium, revisions: Number(e.target.value) }
                              }
                            })}
                            className="w-full px-3 py-2 border border-slate-300 rounded text-sm"
                          />
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-200">
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.premium.features.sourceCode}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  premium: {
                                    ...formData.pricing.premium,
                                    features: { ...formData.pricing.premium.features, sourceCode: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Source Code
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.premium.features.detailedExplanation}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  premium: {
                                    ...formData.pricing.premium,
                                    features: { ...formData.pricing.premium.features, detailedExplanation: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Detailed Explanation
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.premium.features.plagiarismReport}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  premium: {
                                    ...formData.pricing.premium,
                                    features: { ...formData.pricing.premium.features, plagiarismReport: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Plagiarism Report
                          </label>
                          <label className="flex items-center text-xs">
                            <input
                              type="checkbox"
                              checked={formData.pricing.premium.features.videoWalkthrough}
                              onChange={(e) => setFormData({
                                ...formData,
                                pricing: {
                                  ...formData.pricing,
                                  premium: {
                                    ...formData.pricing.premium,
                                    features: { ...formData.pricing.premium.features, videoWalkthrough: e.target.checked }
                                  }
                                }
                              })}
                              className="mr-2"
                            />
                            Video Walkthrough
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Description */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Gig Description* (Min 120 characters)
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={10}
                      placeholder="Describe how you'll help students with their academic needs. Include your approach, expertise, and what makes your service valuable for university-level projects..."
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-900 resize-none"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      {formData.description.length} / 120 characters minimum
                    </p>
                  </div>

                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center">
                      <CheckCircle2 className="w-5 h-5 mr-2 text-indigo-600" />
                      Tips for Academic Descriptions
                    </h4>
                    <ul className="text-sm text-slate-700 space-y-1 list-disc list-inside">
                      <li>Mention specific technologies or methodologies you'll teach</li>
                      <li>Explain your approach to ensuring academic integrity</li>
                      <li>Highlight any university-level experience or certifications</li>
                      <li>Describe the learning outcomes students can expect</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Step 3: FAQ */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-sm text-slate-600">
                      Add frequently asked questions to help students understand your service better. This section is optional but highly recommended.
                    </p>
                  </div>

                  {formData.faqs.length > 0 && (
                    <div className="space-y-3">
                      {formData.faqs.map((faq, index) => (
                        <div key={index} className="border border-slate-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-slate-900 text-sm">{faq.question}</h4>
                            <button
                              onClick={() => handleRemoveFAQ(index)}
                              className="text-red-500 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-slate-600">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-4 border border-slate-200 rounded-lg p-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Question</label>
                      <input
                        type="text"
                        value={newFAQ.question}
                        onChange={(e) => setNewFAQ({ ...newFAQ, question: e.target.value })}
                        placeholder="e.g., Do you provide plagiarism-free work?"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Answer</label>
                      <textarea
                        value={newFAQ.answer}
                        onChange={(e) => setNewFAQ({ ...newFAQ, answer: e.target.value })}
                        rows={3}
                        placeholder="Your detailed answer..."
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                      />
                    </div>
                    <button
                      onClick={handleAddFAQ}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add FAQ
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Gallery */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="text-sm text-slate-600">
                      Upload up to 3 images plus 1 thumbnail to showcase your work. Use academic-themed visuals or examples of past projects.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Thumbnail */}
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-2">Thumbnail (Main Image)</label>
                      <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">Click to upload or drag and drop</p>
                        <p className="text-xs text-slate-500 mt-1">PNG, JPG (max 5MB)</p>
                      </div>
                    </div>

                    {/* Gallery Images */}
                    {[1, 2, 3].map((num) => (
                      <div key={num}>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Image {num}</label>
                        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors cursor-pointer">
                          <ImageIcon className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                          <p className="text-xs text-slate-600">Upload image</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 p-6 flex items-center justify-between">
              <button
                onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
                disabled={currentStep === 0}
                className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                Previous
              </button>

              <div className="flex items-center gap-3">
                {currentStep < steps.length - 1 ? (
                  <button
                    onClick={() => canProceed() && setCurrentStep(currentStep + 1)}
                    disabled={!canProceed()}
                    className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                ) : (
                  <button
                    onClick={handleSaveGig}
                    disabled={isLoading}
                    className="px-8 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center"
                  >
                    {isLoading ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Publish Gig
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Close dropdown when clicking outside */}
      {openDropdown && (
        <div 
          className="fixed inset-0 z-[99]"
          onClick={() => setOpenDropdown(null)}
        />
      )}
    </div>
  );
}
