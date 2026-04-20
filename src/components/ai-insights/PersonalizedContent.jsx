import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { teams, teamData } from '../../data/teamdata';

const INITIAL_COUNT = 2;

const PersonalizedContent = () => {
  const [favoriteTeam, setFavoriteTeam] = useState('Mumbai Indians');
  const [tooltipCardId, setTooltipCardId] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const feedCards = useMemo(() => {
    const team = teamData[favoriteTeam];
    const playerIndex = favoriteTeam.length % team.players.length;
    const randomPlayer = team.players[playerIndex];

    return [
      {
        id: 1,
        type: 'match_update',
        title: `${team.shortName} Match Update`,
        content: `${team.captain} leads the charge! ${team.shortName} building momentum in the middle overs.`,
        time: '2 mins ago',
        icon: '🏏',
      },
      {
        id: 2,
        type: 'player_stats',
        title: 'Player Performance',
        content: `${randomPlayer}: Outstanding performance today! Key contributor for ${team.shortName}.`,
        time: '15 mins ago',
        icon: '📊',
      },
      {
        id: 3,
        type: 'ai_tip',
        title: 'AI Prediction Update',
        content: `${team.shortName} win probability at 72%. Strong bowling performance expected.`,
        time: '1 hour ago',
        icon: '🤖',
      },
      {
        id: 4,
        type: 'match_update',
        title: 'Next Match Preview',
        content: `${team.shortName} vs RCB: Expect an exciting contest at ${team.stadium}.`,
        time: '3 hours ago',
        icon: '🔮',
      },
      {
        id: 5,
        type: 'team_news',
        title: 'Team News',
        content: `${team.captain} confident about upcoming matches. Full squad available for selection.`,
        time: '5 hours ago',
        icon: '📰',
      },
      {
        id: 6,
        type: 'fan_engagement',
        title: 'Fan Engagement',
        content: `${team.shortName} fans are the most passionate! Keep supporting your team.`,
        time: '1 day ago',
        icon: '❤️',
      },
    ];
  }, [favoriteTeam]);

  // Reset showAll when team changes so it always starts collapsed
  const handleTeamChange = (e) => {
    setFavoriteTeam(e.target.value);
    setShowAll(false);
  };

  const visibleCards = showAll ? feedCards : feedCards.slice(0, INITIAL_COUNT);

  const getAvatar = (name) => {
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40'><circle cx='20' cy='20' r='20' fill='%233B82F6'/><text x='50%' y='60%' dominant-baseline='middle' text-anchor='middle' font-size='16' font-family='Arial' fill='white'>${initials}</text></svg>`;
  };

  return (
    <motion.section
      className="py-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-6 pb-2 border-b border-blue-500 dark:border-gray-700">
          <img src={getAvatar('John Doe')} alt="User Avatar" className="w-10 h-10 rounded-full" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">For You</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">Personalized IPL insights</p>
          </div>
        </div>

        <Card className="mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Favorite Team</h3>
          <select
            value={favoriteTeam}
            onChange={handleTeamChange}
            className="w-full px-3 py-2 border-b-2 border-gray-300 dark:border-gray-600 rounded-0 bg-white dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-0"
          >
            {teams.map((team) => (
              <option key={team} value={team}>{team}</option>
            ))}
          </select>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            We'll personalize your feed based on {favoriteTeam}
          </p>
        </Card>

        <div className="space-y-4">
          {visibleCards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: card.id * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{card.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900 dark:text-white">{card.title}</h4>
                      <div className="relative">
                        <button
                          onMouseEnter={() => setTooltipCardId(card.id)}
                          onMouseLeave={() => setTooltipCardId(null)}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                        </button>
                        {tooltipCardId === card.id && (
                          <div className="absolute right-0 top-6 w-48 p-2 bg-gray-900 text-white text-xs rounded-md shadow-lg z-10">
                            Why am I seeing this? Personalized based on your favorite team and recent activity.
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{card.content}</p>
                    <span className="text-xs text-gray-500 dark:text-gray-500">{card.time}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {feedCards.length > INITIAL_COUNT && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              {showAll ? 'Show less' : `Load more`}
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default PersonalizedContent;