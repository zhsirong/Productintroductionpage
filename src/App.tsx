import { Heart, Users, Video, BookOpen, TrendingUp, Target, MessageCircle, Sparkles, ArrowRight, ExternalLink, Smartphone, Lightbulb, Users2, PhoneCall, FileText, Palette, Layers, Workflow, Clock, Shield, Zap } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// Comprehensive image imports from Figma
import imgRevenue from "figma:asset/7f2c1d36a8671aefdceb035eba8520c63c1bb6c0.png";
import imgTechnology from "figma:asset/7161893651627f20065980ee1091970e5138546e.png";
import imgMarketSize from "figma:asset/2ca77a63d925fd7ede628ea44d00bdb196a67140.png";
import imgCompetitive from "figma:asset/88ff2fc70cb25a8e2d3b4f1384caa638f436f2b3.png";
import imgAppIcon from "figma:asset/286de735772e40ac56087b874d9b4b8675949205.png";
import imgMission from "figma:asset/17fef020632b8342f799bb61fbb13a993e31ba8f.png";
import imgMeetMary from "figma:asset/ec44f7f5a3e23ed54fafcfff5f4f4009835032ae.png";
import imgValue from "figma:asset/c89ef70fd15928090ac65dde0bf740028902ffb3.png";
import imgProblem from "figma:asset/5046a277f37f031ba17a8078b02baef2ac695ffe.png";
import imgRevenueStrategy from "figma:asset/bf9f58e4bc3acb13dfbe1db97fa72dbc57419294.png";
import imgProductSolution from "figma:asset/f846a8554605f1df5551d57fd25203701d2680fb.png";
import imgSolutionFramework from "figma:asset/75c821c662d85fc5801d7f84e3f9381f93a87ab7.png";
import imgChatbot from "figma:asset/dd1fd6bd36a8fbcb7bd6612d40d76c8028a9f1b6.png";
import imgFamilyCall from "figma:asset/d63603ecd20915b87249c2fb894f84e474b644e7.png";
import imgResourceHub from "figma:asset/de96d4160e293b91df13d37f031f64d9839ca64c.png";
import imgProfile from "figma:asset/6c7cabe7514c0bf1b483b71ccaf28abd007e095f.png";
import imgHomePage from "figma:asset/de70bd2a671c245c5d1237e0dc0412e7d51d535c.png";
import imgUIShowcase from "figma:asset/44d3acfb269cf0030361adc71dccc3a5fbcace0a.png";
import imgUserFlow from "figma:asset/f33ba9f8c3c4231156ae18777fe5ad35f5f46acc.png";
import imgDesignSystemFull from "figma:asset/61211322cd4326ffddd9feb3eb2c423e1aef44bc.png";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-400/20 rounded-full mix-blend-overlay filter blur-[100px]"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-teal-400/15 rounded-full mix-blend-overlay filter blur-[100px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full shadow-lg mb-8 border border-white/20">
              <Sparkles className="w-4 h-4 text-blue-300" />
              <span className="text-sm text-slate-100">Healthcare Innovation Case Study</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl mb-6 text-white tracking-tight">
              CalmER
            </h1>
            <p className="text-2xl md:text-3xl text-slate-200 mb-8 leading-relaxed">
              Transforming Emergency Room Experience for Elderly Patients
            </p>
            <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              A comprehensive healthcare solution combining AI-powered support, family connectivity, 
              and resource management to reduce anxiety and improve outcomes in emergency care settings.
            </p>
            
            {/* App Icon */}
            <div className="flex justify-center mb-12">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 border border-white/20 shadow-2xl">
                <ImageWithFallback 
                  src={imgAppIcon} 
                  alt="CalmER App Icon" 
                  className="w-32 h-32 rounded-2xl"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <span className="text-slate-300">Product Designer & Analyst</span>
              </div>
              <div className="px-6 py-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <span className="text-slate-300">Ross Business+Tech</span>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* ===== DESIGN FOCUS SECTIONS ===== */}

      {/* Project Overview */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">Project Overview</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Understanding the mission and vision behind CalmER
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 shadow-lg border border-slate-200">
            <ImageWithFallback 
              src={imgMission} 
              alt="CalmER Mission Statement" 
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* User Research */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Users2 className="w-6 h-6 text-amber-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">User Research</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Deep dive into user pain points and needs
            </p>
          </div>

          {/* Problem Analysis */}
          <div className="mb-12">
            <h3 className="text-3xl text-slate-900 text-center mb-8">Problem Definition</h3>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl p-8 shadow-lg border border-red-100">
              <ImageWithFallback 
                src={imgProblem} 
                alt="Detailed Problem Analysis" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Meet Mary - User Persona */}
          <div className="mb-12">
            <h3 className="text-3xl text-slate-900 text-center mb-8">User Persona & Stakeholders</h3>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-lg border border-purple-100">
              <ImageWithFallback 
                src={imgMeetMary} 
                alt="User Persona - Mary and Stakeholders" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Value Proposition */}
          <div>
            <h3 className="text-3xl text-slate-900 text-center mb-8">Value Proposition</h3>
            <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-3xl p-8 shadow-lg border border-blue-100">
              <ImageWithFallback 
                src={imgValue} 
                alt="Value Creation Framework" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Solution Framework */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Lightbulb className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">Design Solution</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A systematic three-pillar approach to transforming emergency care
            </p>
          </div>

          {/* Solution Framework Overview */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 shadow-lg border border-green-100">
              <h3 className="text-2xl text-slate-900 mb-4 text-center">Product Solution</h3>
              <ImageWithFallback 
                src={imgProductSolution} 
                alt="Product Solution Overview" 
                className="w-full rounded-2xl"
              />
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-8 shadow-lg border border-indigo-100">
              <h3 className="text-2xl text-slate-900 mb-4 text-center">Solution Framework</h3>
              <ImageWithFallback 
                src={imgSolutionFramework} 
                alt="Solution Framework" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Key Features with Icons */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">AI Companion</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Empathetic AI chatbot providing real-time emotional support and information to reduce patient anxiety during ER visits.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MessageCircle className="w-3 h-3 text-blue-600" />
                  </div>
                  <span>24/7 conversational support</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Heart className="w-3 h-3 text-blue-600" />
                  </div>
                  <span>Empathy-driven responses</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-3 h-3 text-blue-600" />
                  </div>
                  <span>Wait time updates</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Video className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Family Connect</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                One-tap video calling to bridge the gap between patients and their loved ones during critical moments.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <PhoneCall className="w-3 h-3 text-purple-600" />
                  </div>
                  <span>Instant video calls</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Users className="w-3 h-3 text-purple-600" />
                  </div>
                  <span>Multiple family contacts</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-3 h-3 text-purple-600" />
                  </div>
                  <span>HIPAA-compliant security</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Resource Hub</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Curated health resources and educational materials tailored to patient conditions and needs.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Personalized content</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <BookOpen className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Educational materials</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap className="w-3 h-3 text-emerald-600" />
                  </div>
                  <span>Quick access guides</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* UI/UX Design Showcase - MAIN FOCUS */}
      <section className="py-32 bg-gradient-to-b from-slate-50 via-blue-50 to-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center shadow-md">
                <Palette className="w-7 h-7 text-indigo-600" />
              </div>
              <h2 className="text-5xl md:text-6xl text-slate-900">Interface Design</h2>
            </div>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Clean, accessible, and empathetic design for elderly users
            </p>
          </div>

          {/* Feature Screens - Three Pillars */}
          <div className="mb-20">
            <h3 className="text-3xl text-slate-900 text-center mb-12">Core Feature Interfaces</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* AI Chatbot */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xl text-slate-900">AI Companion</h4>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Conversational interface with empathetic responses and real-time support
                </p>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-4 border border-blue-100">
                  <ImageWithFallback 
                    src={imgChatbot} 
                    alt="AI Chatbot Interface" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>

              {/* Family Call */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-xl flex items-center justify-center">
                    <Video className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xl text-slate-900">Family Connect</h4>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Simple one-tap video calling with large, accessible controls
                </p>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100">
                  <ImageWithFallback 
                    src={imgFamilyCall} 
                    alt="Family Call Interface" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>

              {/* Resource Hub */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-xl text-slate-900">Resource Center</h4>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Organized content library with clear categorization and search
                </p>
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-100">
                  <ImageWithFallback 
                    src={imgResourceHub} 
                    alt="Resource Hub Interface" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Main UI Screens */}
          <div className="mb-20">
            <h3 className="text-3xl text-slate-900 text-center mb-12">Key Application Screens</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl text-slate-900">Home Screen</h4>
                </div>
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-4 border border-slate-200">
                  <ImageWithFallback 
                    src={imgHomePage} 
                    alt="Home Page Interface" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl text-slate-900">Profile Management</h4>
                </div>
                <div className="bg-gradient-to-br from-slate-50 to-purple-50 rounded-2xl p-4 border border-slate-200">
                  <ImageWithFallback 
                    src={imgProfile} 
                    alt="Profile Page" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* UI Components & Design System */}
          <div>
            <h3 className="text-3xl text-slate-900 text-center mb-12">Design System & Components</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl text-slate-900">UI Component Library</h4>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-4 border border-teal-100">
                  <ImageWithFallback 
                    src={imgUIShowcase} 
                    alt="UI Design System Showcase" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
                    <Workflow className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-2xl text-slate-900">User Flow & Journey</h4>
                </div>
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-4 border border-orange-100">
                  <ImageWithFallback 
                    src={imgUserFlow} 
                    alt="User Flow Diagram" 
                    className="w-full rounded-xl shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-slate-900 mb-6">Design Principles</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Core values guiding every design decision
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 shadow-lg border border-blue-100">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Patient-Centered</h3>
              <p className="text-slate-600 leading-relaxed">
                Every feature designed with elderly patients in mind, prioritizing ease of use, 
                accessibility, and emotional support during stressful ER visits.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-lg border border-purple-100">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Simple & Intuitive</h3>
              <p className="text-slate-600 leading-relaxed">
                Clear visual hierarchy, large typography, and high contrast design eliminate complexity, 
                ensuring elderly users can easily navigate without a learning curve.
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-lg border border-emerald-100">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Emotionally Supportive</h3>
              <p className="text-slate-600 leading-relaxed">
                Warm colors, friendly language, and empathetic interactions create a sense of safety 
                and trust in the anxious emergency room environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design System Deep Dive */}
      <section className="py-32 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-[100px]"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full filter blur-[100px]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <Layers className="w-7 h-7 text-blue-300" />
              </div>
              <h2 className="text-5xl md:text-6xl text-white">Design System</h2>
            </div>
            <p className="text-2xl text-slate-300 max-w-3xl mx-auto">
              A comprehensive visual language built for accessibility and clarity
            </p>
          </div>

          {/* Full Design System Reference */}
          <div className="mb-16 bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <ImageWithFallback 
              src={imgDesignSystemFull} 
              alt="Complete Design System - Icons, Colors, Typography, Components" 
              className="w-full rounded-2xl"
            />
          </div>

          {/* Color Palette */}
          <div className="mb-20">
            <h3 className="text-3xl text-white text-center mb-12">Color Palette</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Primary Colors */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl text-white mb-6">Primary Colors</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-500 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Blue</p>
                      <p className="text-slate-400 text-sm">#3B82F6</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Blue Dark</p>
                      <p className="text-slate-400 text-sm">#2563EB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-400 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Blue Light</p>
                      <p className="text-slate-400 text-sm">#60A5FA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Colors */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl text-white mb-6">Secondary Colors</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-purple-500 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Purple</p>
                      <p className="text-slate-400 text-sm">#A855F7</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-emerald-500 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Emerald</p>
                      <p className="text-slate-400 text-sm">#10B981</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-amber-500 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Amber</p>
                      <p className="text-slate-400 text-sm">#F59E0B</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Neutral Colors */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl text-white mb-6">Neutral Colors</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-900 rounded-xl shadow-lg border border-white/20"></div>
                    <div>
                      <p className="text-white">Slate 900</p>
                      <p className="text-slate-400 text-sm">#0F172A</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-600 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Slate 600</p>
                      <p className="text-slate-400 text-sm">#475569</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-xl shadow-lg"></div>
                    <div>
                      <p className="text-white">Slate 100</p>
                      <p className="text-slate-400 text-sm">#F1F5F9</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Iconography */}
          <div className="mb-20">
            <h3 className="text-3xl text-white text-center mb-12">Icon System</h3>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20">
              <div className="grid grid-cols-4 md:grid-cols-8 gap-8">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Chat</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Video className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Video</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Resources</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Health</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Users</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <PhoneCall className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Call</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">Security</span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <span className="text-xs text-slate-300 text-center">AI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="mb-20">
            <h3 className="text-3xl text-white text-center mb-12">Typography</h3>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20">
              <div className="space-y-8">
                <div>
                  <p className="text-sm text-slate-400 mb-2">Display / 60px</p>
                  <p className="text-6xl text-white">Calming Experience</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Heading 1 / 48px</p>
                  <p className="text-5xl text-white">Emergency Care Redefined</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Heading 2 / 36px</p>
                  <p className="text-4xl text-white">Patient-Centered Design</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Body / 16px</p>
                  <p className="text-base text-slate-300 leading-relaxed max-w-3xl">
                    Our typography system prioritizes readability for elderly users with generous line heights, 
                    clear letter spacing, and sufficient contrast ratios that exceed WCAG AA standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Component Showcase */}
          <div>
            <h3 className="text-3xl text-white text-center mb-12">Key Components</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Button Variants */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl text-white mb-6">Button Styles</h4>
                <div className="space-y-4">
                  <button className="w-full px-6 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors shadow-lg">
                    Primary Button
                  </button>
                  <button className="w-full px-6 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors border border-white/20">
                    Secondary Button
                  </button>
                  <button className="w-full px-6 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-colors shadow-lg flex items-center justify-center gap-2">
                    <PhoneCall className="w-5 h-5" />
                    Call Family
                  </button>
                </div>
              </div>

              {/* Card Styles */}
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h4 className="text-xl text-white mb-6">Card Components</h4>
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-white" />
                      </div>
                      <h5 className="text-lg text-white">Feature Card</h5>
                    </div>
                    <p className="text-sm text-slate-300">
                      Elevated cards with icons for feature presentation
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-6 border border-blue-500/30">
                    <h5 className="text-lg text-white mb-2">Gradient Card</h5>
                    <p className="text-sm text-slate-300">
                      Subtle gradients for visual hierarchy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== BUSINESS SECTIONS ===== */}

      {/* Technical Implementation */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-cyan-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">Technical Implementation</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Modern, scalable architecture built for healthcare
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
            <ImageWithFallback 
              src={imgTechnology} 
              alt="Technology Stack & Architecture" 
              className="w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Market Analysis & Business Strategy */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">Market Analysis</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Understanding the market opportunity and competitive landscape
            </p>
          </div>

          {/* Market Size & Competitive */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-8 shadow-lg border border-blue-100">
              <h3 className="text-2xl text-slate-900 mb-6 text-center">Market Size & Opportunity</h3>
              <ImageWithFallback 
                src={imgMarketSize} 
                alt="Market Size Analysis" 
                className="w-full rounded-2xl"
              />
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 shadow-lg border border-purple-100">
              <h3 className="text-2xl text-slate-900 mb-6 text-center">Competitive Landscape</h3>
              <ImageWithFallback 
                src={imgCompetitive} 
                alt="Competitive Analysis" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Revenue Models */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-2xl text-slate-900 mb-6 text-center">Revenue Model</h3>
              <ImageWithFallback 
                src={imgRevenue} 
                alt="Revenue Model Overview" 
                className="w-full rounded-2xl"
              />
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-8 shadow-lg border border-orange-100">
              <h3 className="text-2xl text-slate-900 mb-6 text-center">Pricing Strategy</h3>
              <ImageWithFallback 
                src={imgRevenueStrategy} 
                alt="Revenue & Pricing Strategy" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact & Outcomes */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-blue-50 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-4xl md:text-5xl text-slate-900">Project Impact</h2>
            </div>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Design-driven value creation for all stakeholders
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Patient Experience</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                User-centered design approach significantly improves elderly patient experience in ER settings, 
                reducing anxiety and increasing satisfaction.
              </p>
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <p className="text-3xl text-blue-600 mb-1">40%</p>
                <p className="text-sm text-slate-600">Reduction in anxiety levels</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                <Users2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Multi-Stakeholder Value</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Creates value for patients, families, healthcare workers, and hospitals through 
                improved efficiency and better outcomes.
              </p>
              <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                <p className="text-3xl text-purple-600 mb-1">4+</p>
                <p className="text-sm text-slate-600">Stakeholder groups benefited</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl text-slate-900 mb-3">Operational Efficiency</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Data-driven design optimization reduces LWBS rates and improves hospital resource 
                utilization efficiency.
              </p>
              <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                <p className="text-3xl text-emerald-600 mb-1">20%</p>
                <p className="text-sm text-slate-600">Decrease in LWBS rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h3 className="text-2xl text-white mb-3">CalmER</h3>
            <p className="text-slate-400 mb-6">Transforming Emergency Care Through Design Innovation</p>
            <div className="flex justify-center gap-4">
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <span className="text-slate-300 text-sm">Product Design Case Study</span>
              </div>
              <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                <span className="text-slate-300 text-sm">Ross Business+Tech</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}