import React from "react";
import { topWicketTakers } from "../../data/top-wicketer";
import { motion } from "framer-motion";

const getAvatar = (name) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return `data:image/svg+xml;utf8,
    <svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'>
      <circle cx='40' cy='40' r='40' fill='%23facc15'/>
      <text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle'
        font-size='28' font-family='Arial' fill='black'>${initials}</text>
    </svg>`;
};

const TopWicketTakers = () => {
  const containerVariants = {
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

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const statVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 10,
        delay: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="py-4 pl-3 px-0"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={containerVariants}
    >
      <motion.h2
        className="text-lg font-medium mb-4"
        variants={headerVariants}
      >
        Top Wicket Takers
      </motion.h2>

      <motion.div className="flex flex-col gap-4" variants={containerVariants}>
        {topWicketTakers.map((player, index) => (
          <motion.div
            key={player.id}
            className="rounded-xl shadow-md border p-4 bg-white hover:shadow-lg transition-all duration-300 cursor-pointer"
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              transition: { duration: 0.2 },
            }}
            // whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="flex justify-between items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.5 }}
            >
            <motion.div className="flex">
              <motion.img
                src={getAvatar(player.name)}
                alt={player.name}
                className="w-16 h-16 rounded-full"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              <motion.div
                className="flex flex-col ml-4"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.7 }}
              >
                {/* Name */}
                <motion.h3
                  className="text-lg font-semibold"
                  whileHover={{ color: "#2563eb" }}
                >
                  {player.name}
                </motion.h3>
                {/* Team + Role */}
                <motion.p
                  className="text-sm text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.9 }}
                >
                  {player.team} • {player.role}
                </motion.p>
              </motion.div>
              </motion.div>
              {/* Stats */}
            <motion.div
              className="mt-3 px-2 flex flex-col justify-between text-sm"
              variants={statVariants}
            >
                <div>
                <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.p
                  className="font-bold text-blue-600 text-2xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    delay: index * 0.1 + 1.1,
                  }}
                >
                  {player.wickets}
                </motion.p>
              </motion.div>
            </div>
            </motion.div>
            </motion.div>
            <div className="flex flex-row justify-center space-x-6">
              <motion.div
                className="text-center flex items-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.p
                  className="font-medium text-xs space-x-2 mr-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    delay: index * 0.1 + 1.2,
                  }}
                >
                  {player.innings}
                </motion.p>
                <motion.p
                  className="text-gray-500 text-xs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 1.4 }}
                >
                  Innings
                </motion.p>
              </motion.div>

              <motion.div
                className="text-center flex items-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.p
                  className="font-medium text-xs space-x-2 mr-2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    delay: index * 0.1 + 1.3,
                  }}
                >
                  {player.average}
                </motion.p>
                <motion.p
                  className="text-gray-500 text-xs"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 1.5 }}
                >
                  Avg
                </motion.p>
              </motion.div>
              </div>
            
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default TopWicketTakers;