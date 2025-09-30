import React, { useState } from 'react';
import { ChevronRight, Upload, FileText, Globe, Zap, Shield, Brain, Users, Download, ArrowRight, Menu, X } from 'lucide-react';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [translationDemo, setTranslationDemo] = useState<{
    originalText: string;
    translatedText: string;
    language: string;
    confidence: number;
  } | null>(null);

  const demoTranslations = {
    nepali: {
      originalText: "नमस्कार! म तपाईंलाई भेट्न पाउँदा खुशी लाग्यो।",
      translatedText: "Hello! I am happy to meet you.",
      language: "Nepali",
      confidence: 94
    },
    sinhala: {
      originalText: "ආයුබෝවන්! ඔබව හමුවීමට ලැබීම ගැන මම සතුටු වෙනවා.",
      translatedText: "Hello! I am happy to meet you.",
      language: "Sinhala",
      confidence: 91
    }
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    // Simulate OCR and translation
    setTimeout(() => {
      const randomDemo = Math.random() > 0.5 ? demoTranslations.nepali : demoTranslations.sinhala;
      setTranslationDemo(randomDemo);
    }, 2000);
  };

  const NavBar = () => (
    <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            Traduko
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`transition-colors ${currentPage === 'home' ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('translate')}
              className={`transition-colors ${currentPage === 'translate' ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
            >
              Translate
            </button>
            <button 
              onClick={() => setCurrentPage('features')}
              className={`transition-colors ${currentPage === 'features' ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
            >
              Features
            </button>
            <button 
              onClick={() => setCurrentPage('architecture')}
              className={`transition-colors ${currentPage === 'architecture' ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
            >
              Architecture
            </button>
            <button 
              onClick={() => setCurrentPage('roadmap')}
              className={`transition-colors ${currentPage === 'roadmap' ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}`}
            >
              Roadmap
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-gray-800 rounded-lg mt-2">
              <button 
                onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-gray-300 hover:text-white w-full text-left"
              >
                Home
              </button>
              <button 
                onClick={() => { setCurrentPage('translate'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-gray-300 hover:text-white w-full text-left"
              >
                Translate
              </button>
              <button 
                onClick={() => { setCurrentPage('features'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-gray-300 hover:text-white w-full text-left"
              >
                Features
              </button>
              <button 
                onClick={() => { setCurrentPage('architecture'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-gray-300 hover:text-white w-full text-left"
              >
                Architecture
              </button>
              <button 
                onClick={() => { setCurrentPage('roadmap'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-gray-300 hover:text-white w-full text-left"
              >
                Roadmap
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-pulse">
                Traduko
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mt-4 rounded-full animate-pulse"></div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Translate cultures, not just words.
            </p>
            
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              AI/ML powered translation from Nepalese and Sinhalese to English, preserving meaning and cultural context.
            </p>
            
            <button 
              onClick={() => setCurrentPage('translate')}
              className="group bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25"
            >
              Try Translation Demo
              <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Quick Features Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300">
              <Globe className="text-cyan-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-2">Multi-Language OCR</h3>
              <p className="text-gray-400">Advanced recognition for Nepali and Sinhala scripts</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300">
              <Brain className="text-blue-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-2">AI Translation</h3>
              <p className="text-gray-400">Transformer-based neural machine translation</p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300">
              <Users className="text-purple-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold text-white mb-2">Human-in-Loop</h3>
              <p className="text-gray-400">Editable outputs with confidence scoring</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const TranslatePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Upload & Translate
          </h1>
          <p className="text-xl text-gray-300">
            Experience the power of AI-driven translation
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20">
            <h2 className="text-2xl font-semibold text-white mb-6">Upload Document</h2>
            
            <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-cyan-500/50 transition-colors">
              <Upload className="text-gray-400 mx-auto mb-4" size={48} />
              <p className="text-gray-300 mb-4">Drop your PDF or image here</p>
              <button 
                onClick={() => {
                  const mockFile = new File(['mock'], 'document.pdf', { type: 'application/pdf' });
                  handleFileUpload(mockFile);
                }}
                className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-cyan-500 hover:to-blue-500 transition-all"
              >
                Upload File (Demo)
              </button>
            </div>

            {uploadedFile && (
              <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="text-cyan-400" size={24} />
                  <div>
                    <p className="text-white font-medium">{uploadedFile.name}</p>
                    <p className="text-gray-400 text-sm">Processing with OCR...</p>
                  </div>
                </div>
                {!translationDemo && (
                  <div className="mt-3">
                    <div className="bg-gray-600 rounded-full h-2">
                      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Translation Output */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20">
            <h2 className="text-2xl font-semibold text-white mb-6">Translation Output</h2>
            
            {translationDemo ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-cyan-400 mb-2">Original ({translationDemo.language})</h3>
                  <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-white text-lg">{translationDemo.originalText}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-blue-400 mb-2">English Translation</h3>
                  <div className="bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-white text-lg">{translationDemo.translatedText}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400">Confidence:</span>
                    <span className={`font-semibold ${translationDemo.confidence > 90 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {translationDemo.confidence}%
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                      <Download size={16} />
                      <span>PDF</span>
                    </button>
                    <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                      <Download size={16} />
                      <span>DOCX</span>
                    </button>
                    <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                      <Download size={16} />
                      <span>JSON</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="text-gray-500 mx-auto mb-4" size={48} />
                <p className="text-gray-400">Upload a document to see the translation</p>
              </div>
            )}
          </div>
        </div>

        {/* Sample Translations */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Sample Translations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">Nepali → English</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Original:</p>
                  <p className="text-white text-lg">{demoTranslations.nepali.originalText}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Translation:</p>
                  <p className="text-white text-lg">{demoTranslations.nepali.translatedText}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20">
              <h3 className="text-xl font-semibold text-blue-400 mb-4">Sinhala → English</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Original:</p>
                  <p className="text-white text-lg">{demoTranslations.sinhala.originalText}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Translation:</p>
                  <p className="text-white text-lg">{demoTranslations.sinhala.translatedText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const FeaturesPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Advanced Features
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cutting-edge AI technology meets cultural sensitivity for superior translation experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-cyan-500/25 transition-shadow">
              <Globe className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Hybrid OCR</h3>
            <p className="text-gray-400 leading-relaxed">
              Advanced optical character recognition specifically trained for Nepali and Sinhala scripts with 95%+ accuracy
            </p>
          </div>

          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-blue-500/25 transition-shadow">
              <Brain className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">AI Transformer Translation</h3>
            <p className="text-gray-400 leading-relaxed">
              State-of-the-art neural machine translation using transformer architecture for contextually accurate results
            </p>
          </div>

          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-purple-500/25 transition-shadow">
              <Users className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Human-in-Loop Editor</h3>
            <p className="text-gray-400 leading-relaxed">
              Interactive editing interface allowing human reviewers to refine and perfect AI-generated translations
            </p>
          </div>

          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-green-500/20 hover:border-green-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-green-500/25 transition-shadow">
              <Zap className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Confidence Heatmaps</h3>
            <p className="text-gray-400 leading-relaxed">
              Visual confidence scoring system highlighting translation quality and areas needing human review
            </p>
          </div>

          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-orange-500/25 transition-shadow">
              <FileText className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Glossary & Terminology</h3>
            <p className="text-gray-400 leading-relaxed">
              Customizable glossaries and terminology databases ensuring consistent domain-specific translations
            </p>
          </div>

          <div className="group bg-gray-800/50 backdrop-blur-md rounded-xl p-8 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 p-3 rounded-lg w-fit mb-6 group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-shadow">
              <Shield className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-4">Offline-Ready & Secure</h3>
            <p className="text-gray-400 leading-relaxed">
              Complete offline functionality with enterprise-grade security ensuring data privacy and confidentiality
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const ArchitecturePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            System Architecture
          </h1>
          <p className="text-xl text-gray-300">
            End-to-end AI pipeline for multilingual document translation
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
            {/* Input */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-4 rounded-xl mb-4 inline-block animate-pulse">
                <Upload className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Input</h3>
              <p className="text-gray-400">PDF/Image Upload</p>
            </div>

            <ArrowRight className="text-cyan-400 animate-bounce" size={24} />

            {/* OCR */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded-xl mb-4 inline-block animate-pulse" style={{animationDelay: '0.5s'}}>
                <FileText className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">OCR</h3>
              <p className="text-gray-400">Text Extraction</p>
            </div>

            <ArrowRight className="text-cyan-400 animate-bounce" style={{animationDelay: '0.5s'}} size={24} />

            {/* MT */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-xl mb-4 inline-block animate-pulse" style={{animationDelay: '1s'}}>
                <Brain className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Translation</h3>
              <p className="text-gray-400">AI Processing</p>
            </div>

            <ArrowRight className="text-cyan-400 animate-bounce" style={{animationDelay: '1s'}} size={24} />

            {/* Output */}
            <div className="flex-1 text-center">
              <div className="bg-gradient-to-r from-green-500 to-teal-500 p-4 rounded-xl mb-4 inline-block animate-pulse" style={{animationDelay: '1.5s'}}>
                <Download className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Output</h3>
              <p className="text-gray-400">Translated Document</p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20">
            <h3 className="text-xl font-semibold text-cyan-400 mb-4">OCR Pipeline</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• Document preprocessing and enhancement</li>
              <li>• Script detection (Nepali/Sinhala)</li>
              <li>• Character segmentation and recognition</li>
              <li>• Post-processing and confidence scoring</li>
            </ul>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20">
            <h3 className="text-xl font-semibold text-blue-400 mb-4">Translation Engine</h3>
            <ul className="text-gray-300 space-y-2">
              <li>• Transformer neural networks</li>
              <li>• Attention mechanisms for context</li>
              <li>• Beam search decoding</li>
              <li>• Cultural context preservation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const RoadmapPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Roadmap & Impact
          </h1>
          <p className="text-xl text-gray-300">
            Our journey towards breaking language barriers
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mb-16">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500"></div>
          
          <div className="space-y-12">
            <div className="relative flex items-center">
              <div className="absolute left-6 w-4 h-4 bg-cyan-400 rounded-full border-4 border-gray-900"></div>
              <div className="ml-20 bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20 flex-1">
                <h3 className="text-xl font-semibold text-cyan-400 mb-2">Month 1-2: Foundation</h3>
                <ul className="text-gray-300 space-y-1">
                  <li>• Core OCR development for Nepali scripts</li>
                  <li>• Initial MT model training</li>
                  <li>• Web interface prototype</li>
                </ul>
              </div>
            </div>

            <div className="relative flex items-center">
              <div className="absolute left-6 w-4 h-4 bg-blue-400 rounded-full border-4 border-gray-900"></div>
              <div className="ml-20 bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20 flex-1">
                <h3 className="text-xl font-semibold text-blue-400 mb-2">Month 3-4: Enhancement</h3>
                <ul className="text-gray-300 space-y-1">
                  <li>• Sinhala script integration</li>
                  <li>• Human-in-loop editor</li>
                  <li>• Confidence scoring system</li>
                </ul>
              </div>
            </div>

            <div className="relative flex items-center">
              <div className="absolute left-6 w-4 h-4 bg-purple-400 rounded-full border-4 border-gray-900"></div>
              <div className="ml-20 bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/20 flex-1">
                <h3 className="text-xl font-semibold text-purple-400 mb-2">Month 5-6: Production</h3>
                <ul className="text-gray-300 space-y-1">
                  <li>• Production deployment</li>
                  <li>• Performance optimization</li>
                  <li>• User feedback integration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-cyan-500/20">
            <div className="text-3xl font-bold text-cyan-400 mb-2">95%+</div>
            <div className="text-gray-300">OCR Accuracy</div>
          </div>
          <div className="text-center bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-blue-500/20">
            <div className="text-3xl font-bold text-blue-400 mb-2">1000+</div>
            <div className="text-gray-300">Documents/Hour</div>
          </div>
          <div className="text-center bg-gray-800/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
            <div className="text-gray-300">Availability</div>
          </div>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4">
              Traduko
            </div>
            <p className="text-gray-400">
              Breaking language barriers with AI-powered translation technology.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">NTRO</h3>
            <p className="text-gray-400 mb-2">National Technical Research Organisation</p>
            <p className="text-gray-400">Advanced AI Research Division</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <p className="text-gray-400 mb-2">research@ntro.gov.in</p>
            <p className="text-gray-400">+91-11-2345-6789</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 NTRO. All rights reserved. | Traduko - AI Translation Platform
          </p>
        </div>
      </div>
    </footer>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'translate':
        return <TranslatePage />;
      case 'features':
        return <FeaturesPage />;
      case 'architecture':
        return <ArchitecturePage />;
      case 'roadmap':
        return <RoadmapPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <NavBar />
      {renderCurrentPage()}
      <Footer />
    </div>
  );
}

export default App;