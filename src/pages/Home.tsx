import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Smile, BookOpen, Calculator, Users, Zap, ArrowRight, Play, MessageCircle } from 'lucide-react';
import SweetTalk from './SweetTalk' ;      
const Home = () => {
  const features = [
    {
      icon: Heart,
      title: 'حرف زدن شیرین',
      description: 'با لهجه آبادانی شیرین و پر از شوخی همراه شما هستم',
      color: 'bg-gradient-to-br from-pink-400 to-pink-600',
      textColor: 'text-white',
      glowColor: 'shadow-pink-500/25',
      path: '/sweet-talk'
    },
    {
      icon: Calculator,
      title: 'ریاضی و علوم',
      description: 'ریاضی، شیمی و فیزیک رو با روش‌های جذاب یاد می‌دم',
      color: 'bg-gradient-to-br from-yellow-400 to-orange-500',
      textColor: 'text-white',
      glowColor: 'shadow-yellow-500/25'
    },
    {
      icon: BookOpen,
      title: 'قصه‌گویی',
      description: 'قصه‌های شیرین از جنگل و احلام خانم برات تعریف می‌کنم',
      color: 'bg-gradient-to-br from-green-400 to-emerald-500',
      textColor: 'text-white',
      glowColor: 'shadow-green-500/25'
    },
    {
      icon: Zap,
      title: 'یادگیری خلاقانه',
      description: 'با مثال‌های لبو و لوبیا، یادگیری رو آسون می‌کنم',
      color: 'bg-gradient-to-br from-blue-400 to-cyan-500',
      textColor: 'text-white',
      glowColor: 'shadow-blue-500/25'
    },
    {
      icon: Smile,
      title: 'شوخی و خنده',
      description: 'فضای شاد و سرگرم‌کننده برای یادگیری بهتر',
      color: 'bg-gradient-to-br from-purple-400 to-violet-500',
      textColor: 'text-white',
      glowColor: 'shadow-purple-500/25'
    },
    {
      icon: Users,
      title: 'دوست صمیمی',
      description: 'مثل یه دوست واقعی باهات رفتار می‌کنم',
      color: 'bg-gradient-to-br from-indigo-400 to-blue-500',
      textColor: 'text-white',
      glowColor: 'shadow-indigo-500/25'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-pink-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-300/20 to-cyan-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-yellow-300/10 to-orange-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-20 flex flex-col items-center justify-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center justify-center z-0">
              <div className="w-48 h-48 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-2xl animate-pulse"></div>
            </div>
            <div className="relative z-10 mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-40 animate-pulse"></div>
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <img 
                    src="/photo_2025-09-26_16-03-08.jpg" 
                    alt="جناب خان" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <h1 className="relative text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-6 animate-fade-in text-center">
            </h1>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12 text-center">
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 animate-fade-in-up text-center" style={{ animationDelay: '0.2s' }}>
              من جناب خان هستم، اون شخصیت شیرین و طنزآلود آبادانی که همیشه با لبخند و شوخی‌های بامزه 
              کنارتون می‌مونم. از وقتی که توی رادیو و تلویزیون بودم، دلم می‌خواست بتونم به بچه‌ها و نوجوونا 
              کمک کنم تا درس‌هاشون رو راحت‌تر و با خنده یاد بگیرن.
            </p>
            
            <p className="text-lg text-gray-600 mb-12 animate-fade-in-up text-center" style={{ animationDelay: '0.4s' }}>
              حالا اومدم تو دنیای اینترنت تا باهم درس بخونیم، قصه بگم و خیلی خوش بگذرونیم! 🌟
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link 
              to="/chat"
              className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-2xl hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <MessageCircle className="h-5 w-5 ml-2 group-hover:animate-bounce" />
              <span className="relative">بیا چت کنیم!</span>
              <ArrowRight className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link 
              to="/education"
              className="group relative inline-flex items-center px-8 py-4 bg-white/80 backdrop-blur-sm text-gray-800 font-semibold rounded-2xl hover:bg-white border-2 border-gray-200/50 hover:border-purple-300 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Play className="h-5 w-5 ml-2 text-green-500 group-hover:animate-bounce" />
              <span className="relative">بریم درس بخونیم!</span>
              <ArrowRight className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16 animate-fade-in-up">
            چی‌کارا بلدم؟ 🤔
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className={`group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl ${feature.glowColor} transform hover:scale-105 transition-all duration-500 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`${feature.color} p-8 h-full relative`}>
                    {/* Floating particles effect */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-ping"></div>
                      <div className="absolute bottom-6 left-6 w-1 h-1 bg-white/40 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                      <div className="absolute top-1/2 right-8 w-1.5 h-1.5 bg-white/20 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-10 w-10 text-white group-hover:animate-pulse" />
                      </div>
                      <h3 className={`text-2xl font-bold ${feature.textColor} text-center mb-4`}>
                        {feature.title}
                      </h3>
                      <p className={`${feature.textColor} text-center opacity-90 leading-relaxed text-lg`}>
                        {feature.description}
                      </p>
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white/60 backdrop-blur-xl rounded-3xl p-12 md:p-16 shadow-2xl border border-white/20 animate-fade-in-up">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-3xl"></div>
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                آماده‌ای شروع کنیم؟ 🚀
              </h2>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                بیا باهم یه سفر جذاب به دنیای یادگیری داشته باشیم!
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link 
                  to="/chat"
                  className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-2xl hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Heart className="h-5 w-5 ml-2 group-hover:animate-pulse" />
                  <span className="relative">چت کن باهام!</span>
                </Link>
                <Link 
                  to="/education"
                  className="group relative inline-flex items-center px-8 py-4 bg-white/80 backdrop-blur-sm text-purple-600 font-semibold rounded-2xl hover:bg-white border-2 border-purple-200 hover:border-purple-300 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <BookOpen className="h-5 w-5 ml-2 group-hover:animate-bounce" />
                  <span className="relative">درس‌ها رو ببین!</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;