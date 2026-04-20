import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Chatbot from '../components/ai-insights/Chatbot';
import Predictions from '../components/ai-insights/Predictions';
import PersonalizedContent from '../components/ai-insights/PersonalizedContent';
import SmartHighlights from '../components/ai-insights/SmartHighlights';
import LiveMatchTicker from '../components/ai-insights/LiveMatchTicker';
import ThemeToggle from '../components/common/ThemeToggle';

const AIInsights = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'predictions', label: 'Predictions' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'feed', label: 'My Feed' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'predictions':
        return <Predictions />;
      case 'highlights':
        return <SmartHighlights />;
      case 'feed':
        return <div className='px-8'><PersonalizedContent /></div>;
      default:
        return (
          <div className="space-y-1">
            <Predictions />
            <SmartHighlights />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-8">
              <Chatbot />
              <PersonalizedContent />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Live Match Ticker */}
      <LiveMatchTicker />

      {/* Header */}
      <div className="bg-white dark:bg-gray-800 px-7">
        <div className="container mx-auto px-4 py-4">
          {/* <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Hub</h1>
            <ThemeToggle />
          </div> */}

          {/* Filter Tabs */}
          <ul className="flex space-x-1 border-b border-gray-200 dark:border-gray-700">
            {tabs.map((tab) => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-2 md:px-6 py-3 text-sm font-medium transition-all duration-300 ease-out border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-gray-900 dark:text-white'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-blue-400'
                  }`}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        className="container mx-auto px-1 md:px-4 py-1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {renderContent()}
      </motion.div>
    </div>
  );
};

export default AIInsights;