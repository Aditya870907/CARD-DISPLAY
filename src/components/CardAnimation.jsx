import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function CardStackAnimation() {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    {
      id: 0,
      title: "Study Abroad",
      description:
        "Explore global education opportunities with world-class universities and international exposure.",
      bgColor: "bg-gradient-to-r from-red-400 to-red-500",
      person: "👨‍🎓",
    },
    {
      id: 1,
      title: "Career Launchpad",
      description:
        "Gain internships, skills, and career tools to fast-track your growth in top industries.",
      bgColor: "bg-gradient-to-r from-yellow-400 to-orange-400",
      person: "👩‍💼",
    },
    {
      id: 2,
      title: "Professional Courses",
      description:
        "Enhance your expertise with cutting-edge certifications and specialized training programs.",
      bgColor: "bg-gradient-to-r from-blue-400 to-blue-500",
      person: "👨‍💻",
    },
    {
      id: 3,
      title: "Healthcare Jobs Abroad",
      description:
        "Advance your medical career internationally with specialized placement services worldwide.",
      bgColor: "bg-gradient-to-r from-purple-400 to-purple-500",
      person: "👩‍⚕️",
    },
  ];

  useEffect(() => {
    let currentIndex = -1;

    const cycleCards = () => {
      currentIndex = (currentIndex + 1) % cards.length;
      setActiveCard(currentIndex);

      setTimeout(() => {
        setActiveCard(null);
        setTimeout(cycleCards, 500);
      }, 3000);
    };

    setTimeout(cycleCards, 1000);
  }, []);

  const cardVariants = {
    inactive: {
      height: "80px",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
    active: {
      height: "140px",
      transition: { duration: 0.6, ease: "easeInOut" },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.3 },
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: 0.2 },
    },
  };

  return (
    <div className="max-w-3xl mx-auto p-6 flex items-start">
      <div className="w-full relative">
        {cards.map((card, index) => {
          const isActive = activeCard === card.id;
          const zIndex = cards.length - index; // Higher index = higher z-index

          return (
            <motion.div
              key={card.id}
              className={`
                relative overflow-hidden rounded-2xl text-white cursor-pointer border-2 border-white
                ${card.bgColor} shadow-lg
              `}
              style={{
                zIndex: isActive ? 10 : zIndex,
                marginTop: index === 0 ? 0 : "-20px",
              }}
              variants={cardVariants}
              animate={isActive ? "active" : "inactive"}
              initial="inactive"
            >
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
              </div>

              <div className="relative p-6 h-full flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-white/90">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold">{card.title}</h3>
                  </div>
                  <div className="text-3xl">{card.person}</div>
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      className="mt-4"
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                    >
                      <p className="text-white/90 text-xs leading-relaxed">
                        {card.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default CardStackAnimation;
