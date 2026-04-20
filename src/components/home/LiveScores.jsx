import React from 'react';
import Card from '../common/Card';
import { liveScores } from '../../utils/mockData';

const LiveScores = () => {
  return (
    <section className="py-8">
      <div className="container mx-auto">
        <h3 className="text-2xl font-bold mb-6">Live Scores</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {liveScores.map((match) => (
            <Card key={match.id}>
              <h4 className="text-lg font-semibold mb-2">
                {match.team1} vs {match.team2}
              </h4>
              <p className="text-sm text-gray-600 mb-1">{match.venue}</p>
              <p className="font-medium">{match.score1}</p>
              <p className="font-medium">{match.score2}</p>
              <p className="text-green-600 mt-2">{match.status}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveScores;