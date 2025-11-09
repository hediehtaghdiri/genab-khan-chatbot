import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Chat from './pages/Chat';
import Education from './pages/Education';
import GamesMath from './pages/GamesMath';
import SweetTalk from './pages/SweetTalk';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
        
          <Route path="/education" element={<Education />} />
          <Route path="/games-math" element={<GamesMath />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;