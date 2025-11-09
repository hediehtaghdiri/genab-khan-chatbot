import React, { useState } from 'react';
import { BookOpen, Calculator, Lock, Star, Play, Clock } from 'lucide-react';

const Education = () => {
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);

  const grades = [
    { id: '1', name: 'پایه اول', subjects: ['ریاضی', 'فارسی', 'علوم'] },
    { id: '2', name: 'پایه دوم', subjects: ['ریاضی', 'فارسی', 'علوم'] },
    { id: '3', name: 'پایه سوم', subjects: ['ریاضی', 'فارسی', 'علوم', 'مطالعات اجتماعی'] },
    { id: '4', name: 'پایه چهارم', subjects: ['ریاضی', 'فارسی', 'علوم', 'مطالعات اجتماعی'] },
    { id: '5', name: 'پایه پنجم', subjects: ['ریاضی', 'فارسی', 'علوم', 'مطالعات اجتماعی'] },
    { id: '6', name: 'پایه ششم', subjects: ['ریاضی', 'علوم', 'فارسی', 'مطالعات اجتماعی'] },
    { id: '7', name: 'پایه هفتم', subjects: ['ریاضی', 'علوم', 'فارسی', 'مطالعات اجتماعی'] },
    { id: '8', name: 'پایه هشتم', subjects: ['ریاضی', 'علوم', 'فارسی'] },
    { id: '9', name: 'پایه نهم', subjects: ['ریاضی', 'علوم', 'فارسی'] },
    { id: '10', name: 'پایه دهم', subjects: ['ریاضی', 'فیزیک', 'شیمی'] },
    { id: '11', name: 'پایه یازدهم', subjects: ['ریاضی', 'فیزیک', 'شیمی'] },
    { id: '12', name: 'پایه دوازدهم', subjects: ['ریاضی', 'فیزیک', 'شیمی'] }
  ];

  const mathChapters = [
    {
      id: 1,
      title: 'اعداد و عملیات',
      description: 'یادگیری اعداد طبیعی، صحیح و گویا با روش‌های جذاب',
      duration: '45 دقیقه',
      lessons: 8,
      available: true,
      color: 'bg-gradient-to-r from-pink-400 to-pink-500'
    },
    {
      id: 2,
      title: 'کسرها و اعشار',
      description: 'با لبو و لوبیا یاد می‌گیریم کسرها چطور کار می‌کنن!',
      duration: '60 دقیقه',
      lessons: 12,
      available: true,
      color: 'bg-gradient-to-r from-yellow-400 to-yellow-500'
    },
    {
      id: 3,
      title: 'هندسه مقدماتی',
      description: 'اشکال هندسی رو با قصه‌های جالب یاد می‌گیریم',
      duration: '50 دقیقه',
      lessons: 10,
      available: true,
      color: 'bg-gradient-to-r from-green-400 to-green-500'
    },
    {
      id: 4,
      title: 'معادلات خطی',
      description: 'معادلات رو مثل یه بازی حل می‌کنیم',
      duration: '55 دقیقه',
      lessons: 15,
      available: false,
      color: 'bg-gradient-to-r from-blue-400 to-blue-500'
    },
    {
      id: 5,
      title: 'احتمال و آمار',
      description: 'با بازی‌های شانس احتمال یاد می‌گیریم',
      duration: '40 دقیقه',
      lessons: 9,
      available: false,
      color: 'bg-gradient-to-r from-purple-400 to-purple-500'
    },
    {
      id: 6,
      title: 'توان و ریشه',
      description: 'قدرت اعداد رو کشف می‌کنیم',
      duration: '65 دقیقه',
      lessons: 14,
      available: false,
      color: 'bg-gradient-to-r from-indigo-400 to-indigo-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" dir="rtl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-4">
          بیا باهم درس بخونیم! 📚
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          من جناب خان، با لهجه آبادانی شیرینم همه درس‌هاتون رو آموزش می‌دم! 
          فعلاً ریاضی رو شروع کردیم، باقی درس‌ها هم به زودی میان! 
        </p>
      </div>

      {/* Grade Selection */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          پایه‌تون رو انتخاب کنین:
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {grades.map((grade) => (
            <button
              key={grade.id}
              onClick={() => setSelectedGrade(grade.id)}
              className={`p-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                selectedGrade === grade.id
                  ? 'border-purple-500 bg-purple-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
              }`}
            >
              <div className="text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <h3 className="font-semibold text-gray-800">{grade.name}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {grade.subjects.length} درس
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Math Course Content */}
      {selectedGrade && (
        <div>
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-3xl p-8 mb-12">
            <div className="text-center mb-8">
              <Calculator className="h-16 w-16 mx-auto mb-4 text-purple-600" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                ریاضی پایه {grades.find(g => g.id === selectedGrade)?.name.split(' ')[1]}
              </h2>
              <p className="text-lg text-gray-600">
                با جناب خان و روش‌های خلاقانه ریاضی رو یاد بگیرین!
              </p>
              <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mt-4">
                <Star className="h-4 w-4 mr-2" />
                <span className="font-semibold">فعال و در دسترس</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mathChapters.map((chapter) => (
              <div
                key={chapter.id}
                className={`relative overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${
                  chapter.available ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                {!chapter.available && (
                  <div className="absolute inset-0 bg-gray-900 bg-opacity-50 z-10 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Lock className="h-8 w-8 mx-auto mb-2" />
                      <p className="font-semibold">به زودی!</p>
                    </div>
                  </div>
                )}
                
                <div className={`${chapter.color} p-6 h-full text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                      <Calculator className="h-6 w-6" />
                    </div>
                    {chapter.available && (
                      <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <Play className="h-5 w-5" />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3">{chapter.title}</h3>
                  <p className="text-white text-opacity-90 mb-4 leading-relaxed">
                    {chapter.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-white text-opacity-90">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {chapter.duration}
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-1" />
                      {chapter.lessons} درس
                    </div>
                  </div>
                  
                  {chapter.available && (
                    <button className="w-full mt-4 bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200">
                      شروع یادگیری 🚀
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Coming Soon Subjects */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              درس‌های بعدی که میان: 🔜
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'علوم تجربی', icon: '🔬', color: 'bg-gradient-to-r from-green-400 to-blue-400' },
                { name: 'فیزیک', icon: '⚡', color: 'bg-gradient-to-r from-blue-400 to-purple-400' },
                { name: 'شیمی', icon: '🧪', color: 'bg-gradient-to-r from-purple-400 to-pink-400' },
                { name: 'فارسی', icon: '📝', color: 'bg-gradient-to-r from-pink-400 to-red-400' },
                { name: 'مطالعات اجتماعی', icon: '🌍', color: 'bg-gradient-to-r from-yellow-400 to-orange-400' }
              ].map((subject) => (
                <div key={subject.name} className="relative">
                  <div className={`${subject.color} rounded-2xl p-6 text-white opacity-60`}>
                    <div className="text-center">
                      <div className="text-4xl mb-4">{subject.icon}</div>
                      <h4 className="text-xl font-bold">{subject.name}</h4>
                      <p className="text-sm mt-2">به زودی با جناب خان!</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white bg-opacity-90 text-gray-800 px-4 py-2 rounded-full font-semibold">
                      🔒 در حال توسعه
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!selectedGrade && (
        <div className="text-center py-16">
          <BookOpen className="h-24 w-24 mx-auto mb-6 text-gray-300" />
          <h3 className="text-2xl font-bold text-gray-500 mb-2">
            پایه‌تون رو انتخاب کنین
          </h3>
          <p className="text-gray-400">
            تا بتونم درس‌های مناسب رو نشونتون بدم! 📚
          </p>
        </div>
      )}
    </div>
  );
};

export default Education;