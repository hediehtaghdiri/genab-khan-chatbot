import React, { useState } from 'react';
import { X, User, Calendar, GraduationCap, Heart, Sparkles } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    grade: '',
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const grades = [
    { value: '1', label: 'کلاس اول' },
    { value: '2', label: 'کلاس دوم' },
    { value: '3', label: 'کلاس سوم' },
    { value: '4', label: 'کلاس چهارم' },
    { value: '5', label: 'کلاس پنجم' },
    { value: '6', label: 'کلاس ششم' },
    { value: '7', label: 'کلاس هفتم' },
    { value: '8', label: 'کلاس هشتم' },
    { value: '9', label: 'کلاس نهم' },
    { value: '10', label: 'کلاس دهم' },
    { value: '11', label: 'کلاس یازدهم' },
    { value: '12', label: 'کلاس دوازدهم' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    localStorage.setItem('userProfile', JSON.stringify(formData));
    setIsSubmitted(true);

    // ارسال اطلاعات به وب‌هوک
    try {
      const response = await fetch(
        'https://hedizzzzzzzzzzz.app.n8n.cloud/webhook/13dc1727-44c3-471b-8d73-12113dbca859',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: 'ثبت‌نام کاربر جدید',
            userProfile: {
              name: formData.name,
              age: formData.age,
              grade: formData.grade,
            },
          }),
        }
      );

      if (!response.ok) {
        console.error('خطا در ارسال اطلاعات ثبت‌نام به وب‌هوک:', response.status);
      } else {
        console.log('اطلاعات ثبت‌نام با موفقیت به وب‌هوک ارسال شد');
      }
    } catch (error) {
      console.error('خطا در ارسال به وب‌هوک:', error);
    }

    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
      setCurrentStep(1);
      setFormData({ name: '', age: '', grade: '' });
    }, 3000); // کاهش زمان بسته شدن مودال برای تجربه کاربری بهتر
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">سلام عزیزم! 👋</h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              من جناب خان! اسمت چیه عزیزم؟ بگو ببینم چی صدات کنم که راحت باشی! 😊
            </p>
            <div className="relative">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="اسمت رو اینجا بنویس..."
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-center text-lg transition-all duration-300"
                maxLength={30}
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Heart className="h-5 w-5 text-pink-400" />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {formData.name ? `عامو ${formData.name}` : 'عامو'} چند سالته؟ 🎂
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              بگو ببینم چند سال داری که بدونم چطوری باهات حرف بزنم! اگه کوچیکی بیشتر مهربون باشم، اگه بزرگی مثل دوست رفتار کنم! 🤗
            </p>
            <div className="relative">
              <input
                type="number"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                placeholder="سنت رو اینجا بنویس..."
                className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-center text-lg transition-all duration-300"
                min="6"
                max="25"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Sparkles className="h-5 w-5 text-yellow-400" />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center animate-fade-in-up">
            <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              کلاس چندمی {formData.name ? formData.name : 'عزیزم'}؟ 🎓
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              بگو ببینم چه درس‌هایی برات آماده کنم! هر کلاسی که باشی، من درس‌های مناسبت رو پیدا می‌کنم! 📚✨
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-48 overflow-y-auto px-4">
              {grades.map((grade) => (
                <button
                  key={grade.value}
                  onClick={() => handleInputChange('grade', grade.value)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    formData.grade === grade.value
                      ? 'border-purple-500 bg-purple-50 shadow-lg'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <div className="text-center">
                    <span className="text-2xl mb-2 block">📚</span>
                    <span className="font-semibold text-gray-800 text-sm">{grade.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.age.trim().length > 0 && parseInt(formData.age) >= 6 && parseInt(formData.age) <= 25;
      case 3:
        return formData.grade.trim().length > 0;
      default:
        return false;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm z-50 flex items-center justify-center p-4 min-h-screen">
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-2xl w-full h-[600px] max-h-[90vh] overflow-hidden animate-fade-in-up flex flex-col">
        {/* Gradient border animation */}
        <style>
          {`
            .gradient-border {
              position: relative;
              border-radius: 1.5rem;
              background: white;
            }
            .gradient-border::before {
              content: '';
              position: absolute;
              inset: -3px;
              z-index: -1;
              border-radius: 1.5rem;
              background: linear-gradient(45deg, #ff00ff, #00ffff, #ff0000, #00ff00, #0000ff, #ff00ff);
              background-size: 400%;
              animation: gradientAnimation 10s linear infinite;
            }
            @keyframes gradientAnimation {
              0% { background-position: 0% 50%; }
              50% { background-position: 400% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}
        </style>
        <div className="gradient-border flex flex-col h-full">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-pink-200/30 to-transparent rounded-full -translate-y-20 translate-x-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-200/30 to-transparent rounded-full translate-y-16 -translate-x-16"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-200/10 to-cyan-200/10 rounded-full blur-3xl"></div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 left-6 z-10 p-3 hover:bg-gray-100 rounded-full transition-colors duration-200 group"
          >
            <X className="h-6 w-6 text-gray-500 group-hover:text-gray-700" />
          </button>

          <div className="relative p-6 md:p-10 flex-1 flex flex-col justify-between">
            {isSubmitted ? (
              <div className="flex-1 flex flex-col justify-center text-center animate-fade-in py-6">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl">
                    <Heart className="h-12 w-12 text-white animate-pulse" />
                  </div>
                </div>

                <h3 className="text-3xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent mb-4">
                  آفرین {formData.name} عزیزم! 🎉
                </h3>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 border border-green-200/50">
                  <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                    وای چه خوشحالم که آشنا شدیم! من جناب خان، از الان به بعد دوست صمیمیتم!
                    می‌تونیم باهم درس بخونیم، قصه بگم برات و خیلی خوش بگذرونیم! 💕
                  </p>
                  <p className="text-base text-gray-600 leading-relaxed">
                    حالا که همه چیز آماده‌ست، بریم شروع کنیم! منتظر چت کردن باهات هستم! 🚀
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-inner border border-gray-100">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center justify-center text-base">
                    <User className="h-5 w-5 ml-2 text-purple-500" />
                    اطلاعات ثبت شده:
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600 font-medium">نام:</span>
                      <span className="font-bold text-gray-800">{formData.name}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600 font-medium">سن:</span>
                      <span className="font-bold text-gray-800">{formData.age} سال</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600 font-medium">کلاس:</span>
                      <span className="font-bold text-gray-800">
                        {grades.find((g) => g.value === formData.grade)?.label}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center space-x-2 space-x-reverse text-sm text-gray-500">
                  <Sparkles className="h-4 w-4 text-yellow-500 animate-pulse" />
                  <span>این پنجره خودکار بسته می‌شه...</span>
                  <Sparkles className="h-4 w-4 text-yellow-500 animate-pulse" />
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                {/* Progress indicator */}
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                            step <= currentStep
                              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                              : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {step}
                        </div>
                        {step < 3 && (
                          <div
                            className={`w-10 h-1 mx-2 rounded-full transition-all duration-300 ${
                              step < currentStep ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-200'
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step content */}
                <div className="flex-1 flex items-center justify-center min-h-[300px]">
                  {getStepContent()}
                </div>

                {/* Navigation buttons */}
                <div className="flex justify-between mt-6">
                  <button
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                      currentStep === 1
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 transform hover:scale-105'
                    }`}
                  >
                    قبلی
                  </button>

                  {currentStep < 3 ? (
                    <button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                        canProceed()
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 shadow-lg'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      بعدی
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      disabled={!canProceed()}
                      className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                        canProceed()
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 transform hover:scale-105 shadow-lg'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      تمام! 🎉
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;