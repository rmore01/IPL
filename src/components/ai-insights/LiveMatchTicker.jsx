import React from 'react';
import { motion } from 'framer-motion';
import { liveMatches } from '../../data/livematch';

const LiveMatchTicker = () => {
  
  return (
    <div className="bg-[#d4a017] text-white py-2 overflow-hidden px-7">
      <div className="flex items-center">
        {/* <div className="flex-shrink-0 px-4 w-[80px] bg-red-600 relative z-10">
          <span className="font-bold text-sm">LIVE</span>
        </div> */}
        <motion.div
          className="flex whitespace-nowrap w-full"
          animate={{ x: ["50%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 50,
              ease: "linear",
            },
          }}
        >
          {liveMatches.map((match) => (
            <div key={match.id} className="flex items-center space-x-4">
              <span className="font-semibold">
                {match.team1} vs {match.team2}
              </span>
              <span className="text-sm">
                {match.score1} ({match.overs}) • {match.status}
              </span>
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LiveMatchTicker;