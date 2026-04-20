import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import Input from '../common/Input';
import Button from '../common/Button';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: 'Hello! Ask anything about this match…', sender: 'bot', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [currentMatch, setCurrentMatch] = useState('MI vs CSK');

  const suggestedQuestions = [
    "Who's the best bowler today?",
    "What's the run rate needed?",
    "Player comparison: Rohit vs Kohli",
    "Pitch conditions analysis",
  ];

  const handleSend = (message = input) => {
    if (!message.trim()) return;

    const userMessage = { text: message, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const responses = [
        "Based on current form, Mumbai Indians have a 65% win probability. Their bowling attack looks strong today.",
        "The required run rate is 8.2 runs per over. MI needs 42 runs in 30 balls.",
        "Rohit Sharma has been in excellent form this season with 3 centuries. Kohli is chasing his 80th IPL hundred.",
        "The pitch at Wankhede is expected to assist spinners in the second innings. Batting first could be advantageous.",
      ];
      const response = responses[Math.floor(Math.random() * responses.length)];
      const botMessage = { text: response, sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleSuggestedQuestion = (question) => {
    handleSend(question);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card className="h-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            AI Match Insights
          </h3>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full">
              Live: {currentMatch}
            </span>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-80 overflow-y-auto mb-4 p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={`mb-3 p-3 rounded-lg max-w-[80%] ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white ml-auto'
                  : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <span className="text-xs opacity-70 mt-1 block">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Suggested Questions */}
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Quick Questions
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestion(question)}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded-full transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about this match..."
            className="flex-1"
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default Chatbot;