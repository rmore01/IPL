import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { predictions } from '../../data/prediction';

const Predictions = () => {

  const WinProbabilityBar = ({ team1, team2, prob }) => (
    <div className="mb-4">
      <div className="flex justify-between text-sm font-medium mb-2">
        <span>{team1}</span>
        <span>{team2}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-green-500 h-3 rounded-l-full transition-all duration-500"
          style={{ width: `${prob.team1}%` }}
        ></div>
        <div
          className="bg-orange-500 h-3 rounded-r-full transition-all duration-500"
          style={{ width: `${prob.team2}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mt-1">
        <span>{prob.team1}%</span>
        <span>{prob.team2}%</span>
      </div>
    </div>
  );

  const TopPerformerCard = ({ performer }) => (
    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mb-3">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white">{performer.name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">{performer.role}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            {performer.prediction}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-8">
        
        <div className='mb-10 flex flex-col justify-center items-center'>
            <h3 className="text-2xl font-bold mb-1 text-center pb-2">
              AI Match Predictions
            </h3>
            <p className='bg-yellow-600 h-1 flex justify-center w-24 align-center'></p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {predictions.map((pred) => (
            <motion.div
              key={pred.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {pred.match}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full">
                      {pred.aiAccuracy} accuracy
                    </span>
                    <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full font-medium">
                      {pred.confidence}% confidence
                    </span>
                  </div>
                </div>

                {/* Win Probability Bar */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Win Probability
                  </h4>
                  <WinProbabilityBar
                    team1={pred.team1}
                    team2={pred.team2}
                    prob={pred.winProb}
                  />
                </div>

                {/* Top Predicted Performers */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Top Predicted Performers
                  </h4>
                  {pred.topPerformers.map((performer, index) => (
                    <TopPerformerCard key={index} performer={performer} />
                  ))}
                </div>

                {/* Toss Impact Indicator */}
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                  <div className="flex items-start gap-2">
                    <span className="text-yellow-600 dark:text-yellow-400 mt-0.5">⚖️</span>
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        Toss Impact
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {pred.tossImpact}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Predictions;