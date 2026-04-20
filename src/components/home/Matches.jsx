import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import SkeletonCard from './SkeletonCard';
import Schedule from './Schedule';
import TopWicketTakers from './TopWicketTaker';
import { mockData } from '../../data/mockdata';

// Import team logos from assets
import MI from '../../assets/MI_Mumbai_Indians.svg';
import CSK from '../../assets/CSK_Chennai_Super_Kings.svg';
import RCB from '../../assets/RCB_Royal_Challengers_Bengaluru.svg';
import DC from '../../assets/DC_Delhi_Capitals.svg';
import KKR from '../../assets/KKR_Kolkata_Knight_Riders.svg';
import PK from '../../assets/PBKS_Punjab_Kings.svg';
import RR from '../../assets/RR_Rajasthan_Royals.svg';
import SRH from '../../assets/SRH_Sunrisers_Hyderabad.svg';
import GT from '../../assets/GT_Gujarat_Titans.svg';
import LSG from '../../assets/LSG_Lucknow_Super_Giants.svg';


const API_KEY = 'b21b66cd-5c65-44bf-8f81-5de29b4e681c';
const API_BASE = 'https://api.cricapi.com/v1';

const getTeamLogo = (teamName) => {
  const normalizedName = teamName?.toLowerCase().trim();
  const logos = {
    'mumbai indians': MI,
    'mi': MI,
    'chennai super kings': CSK,
    'csk': CSK,
    'royal challengers bangalore': RCB,
    'royal challengers bengaluru': RCB,
    'rcb': RCB,
    'delhi capitals': DC,
    'dc': DC,
    'kolkata knight riders': KKR,
    'kkr': KKR,
    'punjab kings': PK,
    'pk': PK,
    'pbks': PK,
    'rajasthan royals': RR,
    'rr': RR,
    'sunrisers hyderabad': SRH,
    'srh': SRH,
    'gujarat titans': GT,
    'gt': GT,
    'lucknow super giants': LSG,
    'lsg': LSG,
  };
  return logos[normalizedName] || null;
};


const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cardsPerSlide, setCardsPerSlide] = useState(3);
  const [showTable, setShowTable] = useState(false);
  // const [selectedMatchId, setSelectedMatchId] = useState(null);
    const[selectedMatchTeam, setSelectedMatchTeam] = useState([]);
  const pointsTable = [
    { team: 'Mumbai Indians', played: 14, won: 10, lost: 4, pts: 20, nrr: '+0.732' },
    { team: 'Chennai Super Kings', played: 14, won: 9, lost: 5, pts: 18, nrr: '+0.462' },
    { team: 'Royal Challengers Bangalore', played: 14, won: 8, lost: 6, pts: 16, nrr: '+0.188' },
    { team: 'Delhi Capitals', played: 14, won: 7, lost: 7, pts: 14, nrr: '-0.075' },
    { team: 'Italy Women', played: 14, won: 7, lost: 7, pts: 14, nrr: '-0.075' }
  ];

  const setMatchTeams = (teams) =>{
    let filteredPointsTable = pointsTable.filter(team => teams.includes(team.team));
    setSelectedMatchTeam(filteredPointsTable);
    setShowTable(true)
}



  const panelVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: 'easeOut',
      },
    },
  };

  const renderTablePanel = () => (
    <motion.div
      className="mt-4 mx-2 w-full px-4 h-auto overflow-x-auto rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 py-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={panelVariants}
    >
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-3">Points Table</p>
      <table className="min-w-full text-left text-xs sm:text-sm text-gray-700 dark:text-gray-300">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            <th className="py-2 pr-4">Team</th>
            <th className="py-2 px-2">P</th>
            <th className="py-2 px-2">W</th>
            <th className="py-2 px-2">L</th>
            <th className="py-2 px-2">Pts</th>
            <th className="py-2 px-2">NRR</th>
          </tr>
        </thead>
        <tbody>
          {selectedMatchTeam.map((row) => (
            <tr key={row.team} className="border-b border-gray-100 dark:border-slate-800">
              <td className="py-2 pr-4 font-medium">{row.team}</td>
              <td className="py-2 px-2">{row.played}</td>
              <td className="py-2 px-2">{row.won}</td>
              <td className="py-2 px-2">{row.lost}</td>
              <td className="py-2 px-2">{row.pts}</td>
              <td className="py-2 px-2">{row.nrr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );

  const fetchLiveMatches = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/currentMatches?apikey=${API_KEY}&offset=0`);
      const data = await response.json();

      if (data.status === 'success' && data.data) {
        const liveMatches = data.data
          .map(match => ({
            id: match.id,
            type: 'live',
            name: match.name,
            teams: [match.teamInfo?.[0]?.name, match.teamInfo?.[1]?.name],
            status: match.status,
            venue: match.venue,
            score: match.score
          }));
        return liveMatches;
      }
      return [];
    } catch (error) {
      console.error('Error fetching live matches:', error);
      return [];
    }
  }, []);

  const fetchUpcomingMatches = useCallback(async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

      const response = await fetch(`${API_BASE}/matchesByDateRange?apikey=${API_KEY}&startDate=${today}&endDate=${nextWeek}`);
      const data = await response.json();

      if (data.status === 'success' && data.data) {
        const upcomingMatches = data.data
          .map(match => ({
            id: match.id,
            type: 'upcoming',
            name: match.name,
            teams: [match.teamInfo?.[0]?.name, match.teamInfo?.[1]?.name],
            date: match.date,
            time: match.dateTimeGMT ? new Date(match.dateTimeGMT).toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            }) : 'TBD',
            venue: match.venue
          }));
        return upcomingMatches;
      }
      return [];
    } catch (error) {
      console.error('Error fetching upcoming matches:', error);
      return [];
    }
  }, []);

  const fetchMatches = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [liveMatches, upcomingMatches] = await Promise.all([
        fetchLiveMatches(),
        fetchUpcomingMatches()
      ]);

      // Combine live and upcoming matches
      const allMatches = [...liveMatches, ...upcomingMatches];

      // If no matches found from API, use mock data
      if (allMatches.length === 0) {
        setMatches(mockData);
      } else {
        setMatches(allMatches);
      }
    } catch (error) {
      console.error('Error fetching matches:', error);
      setError('Failed to load matches. Please try again.');
      // Fallback to mock data
      setMatches(mockData);
    } finally {
      setLoading(false);
    }
  }, [fetchLiveMatches, fetchUpcomingMatches]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMatches();
    const interval = setInterval(fetchMatches, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateCardsPerSlide = () => {
      if (window.innerWidth < 768) {
        setCardsPerSlide(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerSlide(2);
      } else {
        setCardsPerSlide(3);
      }
    };

    updateCardsPerSlide();
    window.addEventListener('resize', updateCardsPerSlide);
    return () => window.removeEventListener('resize', updateCardsPerSlide);
  }, []);

//   useEffect(() => {
//     if (matches.length > 0 && !selectedMatchId) {
//       setSelectedMatchId(matches[0].id);
//     }
//   }, [matches, selectedMatchId]);

  const handleRetry = () => {
    fetchMatches();
  };

  if (loading) {
    return (
      <section className="py-8">
        <div className="container mx-auto px-8">
          <h3 className="text-2xl font-bold mb-1 sm:mb-6">IPL Matches</h3>
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-full md:w-1/3">
                <SkeletonCard />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error && matches.length === 0) {
    return (
      <section className="py-2 sm:py-8">
        <div className="container mx-auto px-2 sm:px-8">
          <h3 className="text-2xl font-bold mb-1 sm:mb-6">IPL Matches</h3>
          <div className="text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={handleRetry}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (matches.length === 0) {
    return (
      <section className="py-2 sm:py-8">
        <div className="container mx-auto px-2 sm:px-8">
          <div className='flex flex-col justify-center items-center'>
        <h3 className="text-2xl font-bold mb-1 text-center pb-2">
        IPL Matches
      </h3>
        <p className='bg-yellow-600 h-1 flex justify-center w-24 align-center'></p>
    </div>
          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400">No matches available</p>
          </div>
        </div>
      </section>
    );
  }

  return (
  <section className="py-2 sm:py-8">
    <div className="container mx-auto px-2 sm:px-8">
    <div className='flex flex-col justify-center items-center'>
        <h3 className="text-2xl font-bold mb-1 text-center pb-2">
        IPL Matches
      </h3>
        <p className='bg-yellow-600 h-1 flex justify-center w-24 align-center'></p>
    </div>
      
      <div className="py-2 overflow-hidden">
        <Carousel
          showArrows={true}
          showThumbs={false}
          showStatus={false}
          showIndicators={false}
          infiniteLoop={false}
          autoPlay={false}
          interval={5000}
          transitionTime={500}
          swipeScrollTolerance={5}
          className="carousel-container"
          renderArrowPrev={(onClickHandler, hasPrev) =>
            hasPrev && (
              <button
                onClick={onClickHandler}
                className="absolute left-4 w-8 h-8 text-xs font-semibold top-1/2 -translate-y-1/2 z-50 bg-gray-400 hover:bg-gray-300 text-gray-800 rounded-full p-2"
              >
                ❮
              </button>
            )
          }
          renderArrowNext={(onClickHandler, hasNext) =>
            hasNext && (
              <button
                onClick={onClickHandler}
                className="absolute right-4 w-8 h-8 text-xs font-semibold top-1/2 -translate-y-1/2 z-50 bg-gray-400 hover:bg-gray-300 text-gray-800 rounded-full p-2"
              >
                ❯
              </button>
            )
          }
        >
          {matches
            .reduce((slides, _, index) => {
              if (index % cardsPerSlide === 0) {
                slides.push(matches.slice(index, index + cardsPerSlide));
              }
              return slides;
            }, [])
            .map((slideMatches, slideIndex) => (
              <div
                key={slideIndex}
                className="flex gap-2 justify-center py-4 px-2"
              >
                {slideMatches.map((match) => (
                  <div
                    key={match.id}
                    className="w-full md:w-1/2 lg:w-1/3"
                  >
                    <div
                      className={`cursor-pointer rounded-xl `}
                    //   onClick={() => setSelectedMatchId(match.id)}
                    >
                      <Card>
                        <div className="relative">
                          {/* Header */}
                          <div className="flex justify-between mb-4">
                            <h4 className="text-sm font-semibold truncate">
                              {match.venue}
                            </h4>

                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                match.type === 'live'
                                  ? 'bg-red-500 text-white'
                                  : 'bg-green-500 text-white'
                              }`}
                            >
                              {match.type === 'live'
                                ? 'LIVE'
                                : 'UPCOMING'}
                            </span>
                          </div>

                          {/* Teams */}
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex flex-col items-center flex-1">
                              <img
                                src={getTeamLogo(match.teams?.[0])}
                                alt={match.teams?.[0]}
                                className="w-12 h-8 mb-2"
                              />
                              <span className="text-xs">
                                {match.teams?.[0] || 'Team 1'}
                              </span>
                            </div>

                            <span className="text-red-500 font-bold">
                              VS
                            </span>

                            <div className="flex flex-col items-center flex-1">
                              <img
                                src={getTeamLogo(match.teams?.[1])}
                                alt={match.teams?.[1]}
                                className="w-12 h-8 mb-2"
                              />
                              <span className="text-xs">
                                {match.teams?.[1] || 'Team 2'}
                              </span>
                            </div>
                          </div>

                          {/* Score / Time */}
                          <div className="text-center text-xs">
                            {match.type === 'live' && match.score
                              ? match.score.map((s, i) => (
                                  <span key={i} className='px-2'>
                                    {s.r}/{s.w} ({s.o})
                                  </span>
                                ))
                              : `Starts at ${match.time}`}
                          </div>

                          {/* Status */}
                          <div className="text-center mt-2 text-xs text-blue-600 font-medium">
                            {match.status || 'Scheduled'}
                          </div>

                          <div className="relative  group cursor-pointer flex justify-left items-center text-center mt-2 text-xs text-gray-700 font-semibold border-t-2 border-gray-200 py-3">
                            <span className='mx-1 hover:text-blue-600' onClick={() =>setMatchTeams(match.teams)}>Schedule</span>
                              <span className="absolute bottom-0 left-0 w-[60px] h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            ))}
        </Carousel>
      </div>
    </div>
     {/* Match detail panel */}
{showTable && 
     (<div className='flex flex-col md:flex-row container mx-auto px-2 sm:px-8'>
        <div className='w-full md:w-2/3'>
           <Schedule />
        </div>
        <div className='w-full md:w-4/12 px-4  mx-2 '>
            {selectedMatchTeam.length > 0 ? renderTablePanel() : (
            <div className="w-full h-1/3 overflow-x-auto rounded-xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 py-4 flex justify-center items-center">
                <p className="text-gray-600 dark:text-gray-300">No data to preview</p>
            </div>
            )}
            <TopWicketTakers />
        </div>
       
     </div>
     )}
  </section>
);
};

export default Matches;