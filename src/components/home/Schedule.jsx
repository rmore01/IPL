import React from 'react'
import {data} from '../../data/schedule';
import { motion } from "framer-motion";

function Schedule() {
   const panelVariantsTable = {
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
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={panelVariantsTable}
    >
     <div className="overflow-x-auto p-4">
      <table className="min-w-full border border-blue-500 text-sm text-left">
        
        {/* Table Head */}
        <thead className="bg-blue-500 text-white">
          <tr>
           <th className="p-2 border">Date</th>
            <th className="p-2 border">Match</th>
            <th className="p-2 border">Venue</th>
            <th className="p-2 border">Team 1</th>
            <th className="p-2 border">Team 2</th>
            <th className="p-2 border">Result</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {data.map((match) => (
            <tr key={match.id} className="hover:bg-blue-200">
              <td className="p-2 border">{match.date=new Date(match.date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short"
                })}</td>
              <td className="p-2 border font-semibold">{match.match}</td>
              <td className="p-2 border">{match.venue}</td>

              {/* Team 1 */}
              <td className="p-2 border">
                <div className="font-medium">{match.team1.name}</div>
                <div className="text-xs text-gray-600">
                  {match.team1.score}
                </div>
              </td>

              {/* Team 2 */}
              <td className="p-2 border">
                <div className="font-medium">{match.team2.name}</div>
                <div className="text-xs text-gray-600">
                  {match.team2.score}
                </div>
              </td>

              <td className="p-2 border text-green-600 font-medium">
                {match.result}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
    </motion.div>
  )
}

export default Schedule