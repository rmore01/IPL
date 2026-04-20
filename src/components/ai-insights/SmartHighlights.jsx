import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import Button from '../common/Button';
import { matches, filters, baseHighlightsData } from '../../data/perdonalizedData';

const SmartHighlights = () => {
  const [selectedMatch, setSelectedMatch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHighlights, setGeneratedHighlights] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

 
  // Generate highlights based on selected match
  const generateHighlights = async () => {
    if (!selectedMatch) return;

    setIsGenerating(true);
    setToastMessage('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const matchHighlights = baseHighlightsData[selectedMatch] || [];
    setGeneratedHighlights(matchHighlights);
    setIsGenerating(false);
    setToastMessage(`Generated ${matchHighlights.length} highlights for ${selectedMatch}`);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filter highlights based on selected filter
  const filteredHighlights = useMemo(() => {
    if (generatedHighlights.length === 0) return [];

    return selectedFilter === 'all'
      ? generatedHighlights
      : generatedHighlights.filter(h => h.filter === selectedFilter);
  }, [generatedHighlights, selectedFilter]);

  // Handle share functionality
  const handleShare = async (highlight) => {
    const shareData = {
      title: highlight.title,
      text: `Check out this amazing cricket highlight: ${highlight.title}`,
      url: `https://ipl-ai-hub.com/highlights/${highlight.id}`
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(`${shareData.title} - ${shareData.url}`);
        setToastMessage('Link copied to clipboard!');
        setTimeout(() => setToastMessage(''), 2000);
      }
    } catch (error) {
      setToastMessage('Failed to share. Link copied to clipboard.');
      setTimeout(() => setToastMessage(''), 2000);
    }
  };

  // Handle download functionality
  const handleDownload = (highlight) => {
    // Simulate download
    setToastMessage(`Downloading ${highlight.title}...`);
    setTimeout(() => {
      setToastMessage(`${highlight.title} downloaded successfully!`);
      setTimeout(() => setToastMessage(''), 2000);
    }, 1500);
  };

  return (
    <motion.section
      className="py-8 px-4 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="container mx-auto">
        <div className='mb-10 flex flex-col justify-center items-center'>
            <h3 className="text-2xl font-bold mb-1 text-center pb-2">
              Smart Highlights Generator
            </h3>
            <p className='bg-yellow-600 h-1 flex justify-center w-24 align-center'></p>
        </div>
       
        {/* Toast Notification */}
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50"
          >
            {toastMessage}
          </motion.div>
        )}

        {/* Generate Highlights Section */}
        <Card className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex flex-1">
              <select
                    placeholder="Select a match..."
                    value={selectedMatch}
                    onChange={(e) => setSelectedMatch(e.target.value)}
                    className="w-full px-3 py-2 border-b-2 border-gray-300 dark:border-gray-600 rounded-0 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-0"
                    >
                <option value="">Choose a match...</option>
                {matches.map((match, index) => (
                  <option key={index} value={match}>
                    {match}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-shrink-0">
              <Button
                onClick={generateHighlights}
                disabled={!selectedMatch || isGenerating}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    Generating...
                  </>
                ) : (
                  'Generate Highlights'
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Filters */}
        {generatedHighlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {/* Highlights Grid */}
        {generatedHighlights.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {filteredHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg mb-3 flex items-center justify-center text-4xl relative overflow-hidden">
                    <span className="text-6xl">{highlight.thumbnail}</span>
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                      <button className="opacity-0 hover:opacity-100 bg-white bg-opacity-90 text-gray-900 px-3 py-1 rounded-full text-sm font-medium transition-opacity">
                        ▶ Play
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                      {highlight.duration}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {highlight.views} views
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {highlight.description}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleShare(highlight)}
                      className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md font-medium transition-colors flex items-center justify-center gap-1"
                    >
                      <span>📤</span>
                      Share
                    </button>
                    <button
                      onClick={() => handleDownload(highlight)}
                      className="flex-1 px-3 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm rounded-md font-medium transition-colors flex items-center justify-center gap-1"
                    >
                      <span>⬇️</span>
                      Download
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {selectedMatch ? 'Ready to Generate Highlights' : 'Select a Match to Get Started'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {selectedMatch
                ? `Click "Generate Highlights" to create AI-powered highlight clips for ${selectedMatch}`
                : 'Choose a match from the dropdown above to generate personalized highlights'
              }
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default SmartHighlights;
