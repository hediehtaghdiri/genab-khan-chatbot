import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, Search, MoreVertical, Sparkles } from 'lucide-react';
import RegistrationModal from '../components/RegistrationModal'; // فرض می‌کنیم این فایل در کنار Chat است

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'jenab';
  timestamp: Date;
}

const Chat = () => {
  const [userProfile, setUserProfile] = useState(JSON.parse(localStorage.getItem('userProfile') || '{}'));
  const [isModalOpen, setIsModalOpen] = useState(!userProfile.name); // اگر اطلاعات کاربر نباشد، مودال باز می‌شود
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `سلام ${userProfile.name ? userProfile.name : 'عزیزم'}! من جناب خان، خوش اومدی! چطور می‌تونم بهت کمک کنم؟ 😊`,
      sender: 'jenab',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // به‌روزرسانی userProfile هنگام تغییر localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
      setUserProfile(updatedProfile);
      setIsModalOpen(!updatedProfile.name); // اگر اطلاعات نباشد، مودال باز می‌شود
      if (updatedProfile.name) {
        setMessages((prev) => [
          {
            id: 1,
            text: `سلام ${updatedProfile.name}! من جناب خان، خوش اومدی! چطور می‌تونم بهت کمک کنم؟ 😊`,
            sender: 'jenab',
            timestamp: new Date(),
          },
          ...prev.slice(1), // حفظ پیام‌های قبلی به جز پیام اولیه
        ]);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      console.log('Sending request to webhook:', {
        message: inputText,
        userProfile,
      });

      const response = await fetch(
        'https://hedizzzzzzzzzzz.app.n8n.cloud/webhook/13dc1727-44c3-471b-8d73-12113dbca859',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: inputText,
            userProfile: {
              name: userProfile.name || '',
              age: userProfile.age || '',
              grade: userProfile.grade || '',
            },
          }),
        }
      );

      console.log('Webhook response status:', response.status);

      if (!response.ok) {
        throw new Error('خطا در اتصال به وب‌هوک');
      }

      const data = await response.json();
      console.log('Webhook response data:', data);

      const jenabMessage: Message = {
        id: Date.now() + 1,
        text: data.reply || 'متأسفم، جوابی از سرور نگرفتم! 😕 بگو چیکار کنم؟',
        sender: 'jenab',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, jenabMessage]);
    } catch (error) {
      console.error('Error:', error);
      const jenabMessage: Message = {
        id: Date.now() + 1,
        text: 'وای! یه مشکلی پیش اومد! بیا بعداً امتحان کنیم! 😅',
        sender: 'jenab',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, jenabMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (isModalOpen) {
    return <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />;
  }

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl h-[80vh] flex flex-col bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
        {/* Chat Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20 flex-shrink-0">
          <div className="flex items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg">
                <img
                  src="/photo_2025-09-26_16-03-08.jpg"
                  alt="جناب خان"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <div className="mr-4">
              <h2 className="font-bold text-xl text-gray-800 flex items-center">
                جناب خان
                <Sparkles className="h-4 w-4 mr-2 text-yellow-500 animate-pulse" />
              </h2>
              <p className="text-sm text-green-500 font-medium">آنلاین و آماده چت!</p>
            </div>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            <button className="p-3 hover:bg-gray-100/50 rounded-xl transition-all duration-200 group">
              <Search className="h-5 w-5 text-gray-600 group-hover:text-purple-600 group-hover:scale-110 transition-all duration-200" />
            </button>
            <button className="p-3 hover:bg-gray-100/50 rounded-xl transition-all duration-200 group">
              <MoreVertical className="h-5 w-5 text-gray-600 group-hover:text-purple-600 group-hover:scale-110 transition-all duration-200" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}
            >
              <div className={`flex items-start space-x-3 space-x-reverse max-w-xs md:max-w-md`}>
                {message.sender === 'jenab' && (
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-md opacity-30"></div>
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
                      <img
                        src="/photo_2025-09-26_16-03-08.jpg"
                        alt="جناب خان"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                )}

                <div
                  className={`relative px-6 py-4 rounded-3xl shadow-lg backdrop-blur-sm border transition-all duration-300 hover:scale-105 ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-br-lg border-pink-200/50 shadow-pink-500/25'
                      : 'bg-gradient-to-r from-purple-100/80 to-pink-100/80 text-gray-800 rounded-bl-lg border-purple-200/50 shadow-purple-500/25'
                  }`}
                >
                  <div
                    className={`absolute top-2 right-2 w-2 h-2 rounded-full ${
                      message.sender === 'user' ? 'bg-white/30' : 'bg-purple-400/30'
                    } animate-pulse`}
                  ></div>
                  <p className="leading-relaxed text-lg">{message.text}</p>
                  <p
                    className={`text-xs mt-3 ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-600'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('fa-IR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-md opacity-30"></div>
                    <div className="relative w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-white" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="flex items-start space-x-3 space-x-reverse">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-md opacity-30"></div>
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <img
                      src="/photo_2025-09-26_16-03-08.jpg"
                      alt="جناب خان"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-100/80 to-pink-100/80 backdrop-blur-sm px-6 py-4 rounded-3xl rounded-bl-lg shadow-lg border border-purple-200/50">
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>
                    <div
                      className="w-3 h-3 bg-pink-500 rounded-full animate-bounce"
                      style={{ animationDelay: '0.1s' }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/20 flex-shrink-0">
          <div className="flex items-end space-x-4 space-x-reverse">
            <button className="p-3 hover:bg-purple-100 rounded-xl transition-all duration-200 group">
              <Paperclip className="h-6 w-6 text-gray-600 group-hover:text-purple-600 group-hover:scale-110 transition-all duration-200" />
            </button>

            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="پیامت رو اینجا بنویس..."
                className="w-full px-6 py-4 bg-gray-50/80 backdrop-blur-sm border-2 border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-800 placeholder-gray-500 transition-all duration-300 hover:border-purple-300"
                rows={1}
                style={{ minHeight: '56px', maxHeight: '120px' }}
              />
              <div className="absolute bottom-2 left-2 flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">آنلاین</span>
              </div>
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="relative p-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Send className="h-6 w-6 relative z-10 group-hover:animate-pulse" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;