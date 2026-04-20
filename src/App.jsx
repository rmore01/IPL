import React, { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import AIInsights from './pages/AIInsights';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      <main>
        {currentScreen === 'home' && <Home />}
        {currentScreen === 'ai-insights' && <AIInsights />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
