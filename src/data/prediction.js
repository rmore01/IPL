export const predictions = [
    {
      id: 1,
      match: 'KKR vs PBKS',
      team1: 'KKR',
      team2: 'PBKS',
      winProb: { team1: 65, team2: 35 },
      topPerformers: [
        { name: 'Shreyas Iyer', role: 'Batsman', prediction: '45 runs' },
        { name: 'Andre Russell', role: 'All-rounder', prediction: '2 wickets, 25 runs' },
      ],
      tossImpact: 'Batting first has 60% win rate on this pitch',
      confidence: 78,
      aiAccuracy: '92%',
    },
    {
      id: 2,
      match: 'RR vs SRH',
      team1: 'RR',
      team2: 'SRH',
      winProb: { team1: 42, team2: 58 },
      topPerformers: [
        { name: 'Travis Head', role: 'Batsman', prediction: '52 runs' },
        { name: 'Bhuvneshwar Kumar', role: 'Bowler', prediction: '3 wickets' },
      ],
      tossImpact: 'Chasing teams won 7 of last 10 matches',
      confidence: 71,
      aiAccuracy: '89%',
    },
  ];