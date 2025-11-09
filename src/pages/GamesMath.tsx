import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Award, Heart, Sparkles, ArrowRight, CheckCircle, XCircle, Users, QrCode, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { io, Socket } from 'socket.io-client';

const GamesMathPage: React.FC = () => {
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState<{ name: string; age: string; grade: string } | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [totalQuestions] = useState(100);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [timeLeft, setTimeLeft] = useState(30); // Default for medium
  
  // Multiplayer states
  const [gameMode, setGameMode] = useState<'single' | 'multiplayer' | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [roomId, setRoomId] = useState<string>('');
  const [connectedPlayers, setConnectedPlayers] = useState<Array<{id: string, name: string, score: number}>>([]);
  const [showQRCode, setShowQRCode] = useState(false);
  const [waitingForPlayers, setWaitingForPlayers] = useState(false);
  const [joinRoomCode, setJoinRoomCode] = useState('');

  const encouragingPhrases = [
    `آفرین عامو ${userProfile?.name || ''}! یه کاسه باقالی مهمون من! 🎉`,
    `عالی بود! یه ستاره‌ای لبویی مال تو! ⭐`,
    `برق از چشات می‌پره! مثل ستاره می‌درخشی! ✨`,
    `وای چه باهوشی! جناب خان بهت افتخار می‌کنه! 💕`,
    `آفرین قهرمان! یه جایزه برات دارم! 🏆`,
    `عامو، تو بهترینی! بیا با هم جشن بگیریم! 🎊`,
    `ستاره کلاس شدی! همه بهت حسودی می‌کنن! 🌟`,
    `عالی! حالا بریم سوال بعدی رو فتح کنیم! 🚀`
  ];

  const discouragingPhrases = [
    'نگران نباش عامو، دفعه بعد بهتر می‌شه! 😊',
    'تقریباً درست بود! دوباره امتحان کن! 🔄',
    'جناب خان کمکت می‌کنه! 💪',
    'اشکال نداره! یه کم تمرین کنیم، درست می‌شه! 📚'
  ];

  // Multiplayer functions
  const createRoom = () => {
    try {
      const newSocket = io('http://localhost:3001', {
        timeout: 5000,
        forceNew: true
      });
      setSocket(newSocket);
      
      const newRoomId = Math.random().toString(36).substr(2, 9);
      setRoomId(newRoomId);
      setShowQRCode(true);
      setWaitingForPlayers(true);
      
      // Handle connection errors
      newSocket.on('connect_error', (error) => {
        console.log('Socket connection error:', error);
        alert('خطا در اتصال به سرور! ولی می‌تونی QR کد رو به دوستت نشون بدی.');
        // Keep QR code visible even without server connection
        setShowQRCode(true);
        setWaitingForPlayers(false);
      });
      
      newSocket.on('connect', () => {
        console.log('Socket connected successfully');
        newSocket.emit('createRoom', {
          roomId: newRoomId,
          playerName: userProfile?.name,
          playerId: newSocket.id
        });
      });
      
      newSocket.on('playerJoined', (player: any) => {
        setConnectedPlayers(prev => [...prev, player]);
      });
      
      newSocket.on('gameStart', () => {
        setWaitingForPlayers(false);
        setShowQRCode(false);
      });
    } catch (error) {
      console.log('Error creating socket:', error);
      alert('خطا در اتصال به سرور! بازی به حالت انفرادی ادامه پیدا می‌کنه.');
      setGameMode('single');
      setShowQRCode(false);
      setWaitingForPlayers(false);
    }
  };

  const joinRoom = (roomIdToJoin: string) => {
    try {
      // For now, just show a message that joining is not available without server
      alert(`در حال پیوستن به اتاق: ${roomIdToJoin}\n\nمتأسفانه در حال حاضر سرور multiplayer در دسترس نیست، ولی می‌تونی با همین کد به دوستت بگی تا بازی رو شروع کنه!`);
      
      // Simulate joining room
      setRoomId(roomIdToJoin);
      setGameMode('multiplayer');
      setShowQRCode(false);
      setJoinRoomCode('');
      
      // In a real implementation, you would connect to socket server here
      // For now, we'll just show a message and continue with single player
      setTimeout(() => {
        alert('بازی به حالت انفرادی ادامه پیدا می‌کنه!');
        setGameMode('single');
      }, 2000);
      
    } catch (error) {
      console.log('Error joining room:', error);
      alert('خطا در پیوستن به اتاق!');
    }
  };

  const generateQuestions = (grade: string, difficulty: 'easy' | 'medium' | 'hard') => {
    const gradeNum = parseInt(grade);
    const questionBank: any[] = [];
    let maxNum = difficulty === 'easy' ? 20 : difficulty === 'medium' ? 50 : 100;

    for (let i = 0; i < totalQuestions; i++) {
      let question = '';
      let answer = 0;
      let questionType = '';

      if (gradeNum <= 3) {
        const num1 = Math.floor(Math.random() * maxNum) + 1;
        const num2 = Math.floor(Math.random() * maxNum) + 1;
        const operation = Math.random() > 0.5 ? '+' : '-';
        if (operation === '-') {
          question = `${Math.max(num1, num2)} - ${Math.min(num1, num2)} = ?`;
          answer = Math.max(num1, num2) - Math.min(num1, num2);
        } else {
          question = `${num1} + ${num2} = ?`;
          answer = num1 + num2;
        }
        questionType = 'جمع و تفریق';
      } else if (gradeNum <= 6) {
        const num1 = Math.floor(Math.random() * (maxNum / 2)) + 1;
        const num2 = Math.floor(Math.random() * (maxNum / 2)) + 1;
        const operation = Math.random() > 0.5 ? '*' : '/';
        if (operation === '/') {
          question = `${num1 * num2} ÷ ${num2} = ?`;
          answer = num1;
        } else {
          question = `${num1} × ${num2} = ?`;
          answer = num1 * num2;
        }
        questionType = 'ضرب و تقسیم';
      } else if (gradeNum <= 9) {
        const x = Math.floor(Math.random() * (maxNum / 2)) + 1;
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        if (Math.random() > 0.5) {
          question = `اگر x = ${x}، پس ${a}x + ${b} = ?`;
          answer = a * x + b;
        } else {
          question = `مساحت مستطیل با طول ${a + 5} و عرض ${b + 3} چقدره؟`;
          answer = (a + 5) * (b + 3);
        }
        questionType = 'جبر و هندسه';
      } else {
        const x = Math.floor(Math.random() * maxNum) + 1;
        const a = Math.floor(Math.random() * (difficulty === 'hard' ? 20 : 10)) + 2;
        if (Math.random() > 0.5) {
          question = `حل معادله: ${a}x = ${a * x}`;
          answer = x;
        } else {
          question = `مجذور ${x} + ${x * 2} = ?`;
          answer = x * x + x * 2;
        }
        questionType = 'جبر پیشرفته';
      }

      questionBank.push({
        id: i,
        question,
        answer: answer.toString(),
        type: questionType,
        hint: `فکر کن و حلش کن عامو! 😊`
      });
    }

    return questionBank;
  };

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (!profile) {
      // Create a default profile for testing
      const defaultProfile = {
        name: 'کاربر مهمان',
        age: '8',
        grade: '3'
      };
      localStorage.setItem('userProfile', JSON.stringify(defaultProfile));
      setUserProfile(defaultProfile);
      return;
    }
    const parsedProfile = JSON.parse(profile);
    setUserProfile(parsedProfile);
  }, [navigate]);

  useEffect(() => {
    if (userProfile && difficulty) {
      const timerDuration = difficulty === 'easy' ? 45 : difficulty === 'medium' ? 30 : 15;
      setTimeLeft(timerDuration);

      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setShowFeedback(true);
            setIsCorrect(false);
            setTimeout(() => {
              setShowFeedback(false);
              setUserAnswer('');
              if (currentQuestionIndex < totalQuestions - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setTimeLeft(timerDuration);
              } else {
                alert(`آفرین! امتیازت: ${score}/${totalQuestions} 🎉`);
              }
              return timerDuration;
            }, 3000);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [currentQuestionIndex, difficulty, userProfile, score, totalQuestions]);

  // Multiplayer socket events
  useEffect(() => {
    if (socket && gameMode === 'multiplayer') {
      socket.on('playerAnswer', (data: any) => {
        // Update other players' scores
        setConnectedPlayers(prev => 
          prev.map(player => 
            player.id === data.playerId 
              ? { ...player, score: data.score }
              : player
          )
        );
      });

      socket.on('gameFinished', (data: any) => {
        // Show final results
        const winner = data.finalScore > score ? 'دوستت' : userProfile?.name;
        alert(`بازی تمام شد! برنده: ${winner} 🏆`);
      });

      socket.on('disconnect', () => {
        alert('اتصال قطع شد! دوباره تلاش کن!');
        setSocket(null);
        setGameMode(null);
        setDifficulty(null);
      });

      return () => {
        socket.off('playerAnswer');
        socket.off('gameFinished');
        socket.off('disconnect');
      };
    }
  }, [socket, gameMode, score, userProfile?.name]);

  const handleDifficultySelect = (level: 'easy' | 'medium' | 'hard') => {
    setDifficulty(level);
    if (userProfile) {
      setQuestions(generateQuestions(userProfile.grade, level));
      
      // Start multiplayer game if in multiplayer mode and questions are generated
      if (gameMode === 'multiplayer' && socket) {
        setTimeout(() => {
          socket.emit('startGame', {
            roomId,
            difficulty: level,
            questions: generateQuestions(userProfile.grade, level)
          });
        }, 1000);
      }
    }
  };

  const handleAnswerSubmit = () => {
    if (!userAnswer.trim()) return;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrectAnswer = userAnswer.trim() === currentQuestion.answer;
    setIsCorrect(isCorrectAnswer);

    if (isCorrectAnswer) {
      setScore(prev => prev + 1);
    }

    // Send answer to other players in multiplayer mode
    if (gameMode === 'multiplayer' && socket) {
      socket.emit('playerAnswer', {
        roomId,
        playerId: socket.id,
        playerName: userProfile?.name,
        questionIndex: currentQuestionIndex,
        answer: userAnswer.trim(),
        isCorrect: isCorrectAnswer,
        score: isCorrectAnswer ? score + 1 : score
      });
    }

    setShowFeedback(true);

    setTimeout(() => {
      setShowFeedback(false);
      setUserAnswer('');
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        const timerDuration = difficulty === 'easy' ? 45 : difficulty === 'medium' ? 30 : 15;
        setTimeLeft(timerDuration);
      } else {
        // Game finished
        if (gameMode === 'multiplayer' && socket) {
          socket.emit('gameFinished', {
            roomId,
            playerId: socket.id,
            finalScore: score + (isCorrectAnswer ? 1 : 0)
          });
        }
        alert(`آفرین! امتیازت: ${score + (isCorrectAnswer ? 1 : 0)}/${totalQuestions} 🎉`);
      }
    }, 3000);
  };

  if (!userProfile) return <div className="flex items-center justify-center min-h-screen">در حال بارگذاری...</div>;

  // Game mode selection
  if (!gameMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8 px-4" dir="rtl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              انتخاب حالت بازی با جناب خان! 🚀
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              {userProfile?.name} جان، می‌خوای تنها بازی کنی یا با دوستت؟
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setGameMode('single')}
              className="p-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center space-y-4"
            >
              <Heart className="h-12 w-12 animate-pulse" />
              <span className="text-2xl font-bold">بازی انفرادی</span>
              <span className="text-lg opacity-90">تنها بازی کن و مهارتت رو محک بزن!</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const newRoomId = Math.random().toString(36).substr(2, 9);
                setRoomId(newRoomId);
                setShowQRCode(true);
                setGameMode('multiplayer');
              }}
              className="p-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center space-y-4"
            >
              <Users className="h-12 w-12 animate-pulse" />
              <span className="text-2xl font-bold">بازی دو نفره</span>
              <span className="text-lg opacity-90">با دوستت بازی کن و رقابت کنید!</span>
            </motion.button>
          </div>

        </div>
      </div>
    );
  }

  // Show QR Code page
  if (showQRCode && roomId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8 px-4" dir="rtl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => {
                setShowQRCode(false);
                setRoomId('');
                setGameMode(null);
              }}
              className="mb-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowRight className="h-6 w-6 ml-2" />
              بازگشت
            </button>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              دعوت دوست برای بازی! 🎮
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              {userProfile?.name} جان، این کد رو به دوستت بده!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-6"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              کد اتاق بازی 🎯
            </h2>
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-8 rounded-2xl mb-6">
              <div className="text-6xl font-bold text-purple-600 mb-4 font-mono">
                {roomId}
              </div>
              <p className="text-lg text-gray-700">
                این کد رو به دوستت بده تا بتونه به بازی بپیونده!
              </p>
            </div>
            
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  navigator.clipboard.writeText(roomId);
                  alert('کد کپی شد!');
                }}
                className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:from-green-600 hover:to-emerald-600"
              >
                کپی کردن کد 📋
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowQRCode(false);
                  setWaitingForPlayers(false);
                  setGameMode('single');
                }}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:from-blue-600 hover:to-cyan-600"
              >
                شروع بازی انفرادی 🎮
              </motion.button>
            </div>
          </motion.div>

          {/* Join Room Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              یا به بازی دوستت بپیوند! 🤝
            </h2>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="کد اتاق دوستت رو اینجا وارد کن..."
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-center text-lg"
                  onChange={(e) => {
                    setJoinRoomCode(e.target.value);
                  }}
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (joinRoomCode.trim()) {
                    joinRoom(joinRoomCode.trim());
                  } else {
                    alert('لطفاً کد اتاق رو وارد کن!');
                  }
                }}
                className="w-full px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:from-purple-600 hover:to-pink-600"
              >
                پیوستن به بازی دوست 🎮
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Difficulty selection
  if (!difficulty) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8 px-4" dir="rtl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => setGameMode(null)}
              className="mb-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowRight className="h-6 w-6 ml-2" />
              بازگشت
            </button>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              انتخاب سطح بازی با جناب خان! 🚀
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              {userProfile?.name} جان، آماده‌ای؟ یه سطح انتخاب کن تا شروع کنیم!
            </p>
            {gameMode === 'multiplayer' && (
              <p className="text-sm text-purple-600 mt-2">
                حالت دو نفره انتخاب شده! 🎮
              </p>
            )}
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { level: 'easy', label: 'آسون', color: 'from-green-500 to-emerald-500', icon: Heart },
              { level: 'medium', label: 'متوسط', color: 'from-blue-500 to-cyan-500', icon: Star },
              { level: 'hard', label: 'سخت', color: 'from-red-500 to-pink-500', icon: Award }
            ].map(({ level, label, color, icon: Icon }) => (
              <motion.button
                key={level}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDifficultySelect(level as 'easy' | 'medium' | 'hard')}
                className={`p-6 bg-gradient-to-r ${color} text-white rounded-2xl shadow-lg flex items-center justify-center space-x-2 space-x-reverse`}
              >
                <Icon className="h-6 w-6 animate-pulse" />
                <span className="font-semibold">{label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Multiplayer room setup
  if (gameMode === 'multiplayer' && difficulty && !questions.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8 px-4" dir="rtl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <button
              onClick={() => {
                setGameMode(null);
                setDifficulty(null);
                if (socket) {
                  socket.disconnect();
                  setSocket(null);
                }
              }}
              className="mb-4 flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowRight className="h-6 w-6 ml-2" />
              بازگشت
            </button>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              بازی دو نفره با جناب خان! 🎮
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              {userProfile?.name} جان، دوستت رو دعوت کن تا با هم بازی کنید!
            </p>
          </motion.div>

          {!showQRCode && !waitingForPlayers && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={createRoom}
                className="p-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center space-y-4"
              >
                <QrCode className="h-12 w-12 animate-pulse" />
                <span className="text-2xl font-bold">ایجاد اتاق</span>
                <span className="text-lg opacity-90">یه اتاق بساز و QR کد رو به دوستت نشون بده!</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const roomId = prompt('کد اتاق رو وارد کن:');
                  if (roomId) joinRoom(roomId);
                }}
                className="p-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl shadow-lg flex flex-col items-center justify-center space-y-4"
              >
                <Share2 className="h-12 w-12 animate-pulse" />
                <span className="text-2xl font-bold">پیوستن به اتاق</span>
                <span className="text-lg opacity-90">با کد اتاق به بازی دوستت بپیوند!</span>
              </motion.button>
            </div>
          )}

          {showQRCode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl shadow-xl p-8 mb-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                QR کد اتاق بازی 🎯
              </h2>
              <div className="bg-white p-6 rounded-2xl mb-4 shadow-inner border-2 border-gray-200">
                <QRCodeSVG 
                  value={`${window.location?.origin || 'http://localhost:5174'}/join-room/${roomId}`}
                  size={200}
                  className="mx-auto block"
                />
              </div>
              <p className="text-lg text-gray-600 mb-4">
                این QR کد رو به دوستت نشون بده تا بتونه به بازی بپیونده!
              </p>
              <div className="bg-purple-100 p-4 rounded-xl mb-4">
                <p className="text-sm text-purple-800 font-mono">
                  کد اتاق: <span className="font-bold">{roomId}</span>
                </p>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                منتظریم دوستت بیاد... 🤝
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setShowQRCode(false);
                  setWaitingForPlayers(false);
                  setGameMode('single');
                }}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg transition-all duration-300 hover:from-blue-600 hover:to-cyan-600"
              >
                شروع بازی انفرادی 🎮
              </motion.button>
            </motion.div>
          )}

          {waitingForPlayers && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 text-center"
            >
              <Sparkles className="h-12 w-12 text-yellow-500 mx-auto mb-4 animate-spin" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                منتظر بازیکنان... ⏳
              </h3>
              <p className="text-gray-600">
                بازیکنان متصل: <span className="font-bold">{connectedPlayers.length + 1}</span>
              </p>
              {connectedPlayers.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">بازیکنان آنلاین:</p>
                  <div className="space-y-1">
                    <div className="bg-white rounded-lg p-2 text-sm font-medium">
                      👤 {userProfile?.name} (شما)
                    </div>
                    {connectedPlayers.map((player) => (
                      <div key={player.id} className="bg-white rounded-lg p-2 text-sm font-medium">
                        👤 {player.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8 px-4" dir="rtl">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={() => {
              if (socket) {
                socket.disconnect();
                setSocket(null);
              }
              navigate(-1);
            }}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowRight className="h-6 w-6 ml-2" />
            بازگشت
          </button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            {gameMode === 'multiplayer' ? 'بازی دو نفره با جناب خان! 🎮' : 'بازی و ریاضی با جناب خان! 🚀'}
          </h1>
          <div className="text-left">
            <span className="text-sm text-gray-600">سوال {currentQuestionIndex + 1} از {totalQuestions}</span>
          </div>
        </motion.div>

        {/* Timer */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center mb-6 p-4 bg-white rounded-2xl shadow-lg"
        >
          <p className="text-xl font-bold text-gray-800">زمان باقی‌مانده: {timeLeft} ثانیه</p>
        </motion.div>

        {/* Score */}
        {gameMode === 'multiplayer' ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-6 p-4 bg-white rounded-2xl shadow-lg"
          >
            <div className="flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-purple-500 ml-2" />
              <h3 className="text-lg font-bold text-gray-800">جدول امتیازات</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl">
                <span className="font-bold text-gray-800">👤 {userProfile?.name}</span>
                <span className="text-xl font-bold text-yellow-600">{score}</span>
              </div>
              {connectedPlayers.map((player) => (
                <div key={player.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium text-gray-700">👤 {player.name}</span>
                  <span className="text-xl font-bold text-gray-600">{player.score}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center mb-6 p-4 bg-white rounded-2xl shadow-lg"
          >
            <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2 animate-spin slow" />
            <p className="text-xl font-bold text-gray-800">امتیاز: {score}</p>
          </motion.div>
        )}

        {/* Question Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-6 text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <Award className="h-12 w-12 text-green-500 ml-3 animate-pulse" />
              <h2 className="text-2xl font-bold text-gray-800">{currentQuestion.question}</h2>
            </div>
            <p className="text-gray-600 mb-4 italic">{currentQuestion.hint}</p>
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="جوابت رو بنویس..."
              className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-yellow-500 text-center text-lg transition-all duration-300"
              disabled={showFeedback}
            />
            {!showFeedback && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAnswerSubmit}
                disabled={!userAnswer.trim()}
                className={`mt-6 px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold rounded-2xl shadow-lg transition-all duration-300 ${
                  !userAnswer.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:from-yellow-600 hover:to-orange-600'
                }`}
              >
                بررسی کن! ✨
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Feedback */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`p-6 rounded-2xl shadow-lg text-center mb-6 ${
                isCorrect ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
              }`}
            >
              <motion.div
                animate={{ rotate: isCorrect ? 360 : 0 }}
                transition={{ duration: 0.5 }}
              >
                {isCorrect ? (
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4 animate-bounce" />
                ) : (
                  <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4 animate-bounce" />
                )}
              </motion.div>
              <p className="text-xl font-bold text-gray-800 mb-2">
                {isCorrect ? 'درست!' : `اشتباه! جواب درست: ${currentQuestion.answer}`}
              </p>
              <p className="text-lg text-gray-600">
                {isCorrect
                  ? encouragingPhrases[Math.floor(Math.random() * encouragingPhrases.length)]
                  : timeLeft === 0
                  ? 'وقتت تموم شد! ولی نگران نباش، سوال بعدی منتظرته! 😊'
                  : discouragingPhrases[Math.floor(Math.random() * discouragingPhrases.length)]}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-500"
            />
          </div>
          <p className="text-sm text-gray-500 text-center mt-2">پیشرفت: {Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%</p>
        </div>

        {/* Encouragement Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-r from-pink-100 to-blue-100 rounded-2xl p-4 text-center"
        >
          <Sparkles className="h-6 w-6 text-purple-500 mx-auto mb-2 animate-pulse" />
          <p className="text-lg font-semibold text-gray-800">
            جناب خان داره بهت لبخند می‌زنه! ادامه بده عامو {userProfile.name}! 😊
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default GamesMathPage;