import React from "react";
import step1 from "./assets/step1.png";
import step2 from "./assets/step2.png";
import step3 from "./assets/step3.png";
import step4 from "./assets/step4.png";

const steps = [
  { id: 1, label: "Discover", image: step1 },
  { id: 2, label: "Learn", image: step2 },
  { id: 3, label: "Level Up", image: step3 },
  { id: 4, label: "Get Hired", image: step4 },
];

const Guide: React.FC = () => {
  return (
    <section className="relative w-full bg-white overflow-visible py-[8vh]">
      {/* Heading */}
      <div className="text-center mb-[4vh] px-4">
        <h2
          className="font-bold leading-tight"
          style={{ fontSize: "clamp(26px, 3vw, 78px)" }}
        >
          <span className="text-[#ff7a00] mr-2">•</span>
          How nxtRole.ai guides you
        </h2>
        <p
          className="mt-4 mx-auto text-gray-600 max-w-[65ch]"
          style={{ fontSize: "clamp(14px, 1.4vw, 32px)" }}
        >
          Your personalized AI journey – from{" "}
          <span className="text-[#ea580c] font-semibold">Discovering</span>{" "}
          your ideal role to building proof of your skills, step by step
        </p>
      </div>

      {/* Curvy glowing line */}
      <div className="absolute inset-x-0 z-0 hidden sm:block" style={{ top: "45%" }}>
        <svg
          className="w-full"
          viewBox="0 0 2000 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ height: "clamp(150px, 25vmin, 400px)", opacity: 0.7 }}
        >
          <path
            d="M0 200 C300 0, 400 400, 700 200 S1100 0, 1400 200 S1700 400, 2000 200"
            stroke="#FF7A00"
            strokeWidth="clamp(4px, 1vmin, 24px)"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="clamp(2, 1vmin, 8)" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>

      {/* Steps */}
      <div
        className="flex flex-wrap justify-center items-center mt-[10vh]"
        style={{ gap: "clamp(50px, 10vw, 200px)" }}
      >
        {steps.map((step) => (
          <div
  className="group flex flex-col items-center relative"
  style={{ gap: "clamp(10px, 2vh, 32px)", zIndex: 1 }}
>
  {/* Circle */}
  <div
    className="flex items-center justify-center rounded-full shadow-lg
               bg-gradient-to-br from-orange-500 to-orange-300
               w-[clamp(120px,20vmin,220px)] h-[clamp(120px,20vmin,220px)]
               transition-transform duration-300 group-hover:scale-110"
  >
    <img
      src={step.image}
      alt={step.label}
      className="w-[clamp(40px,6vmin,80px)] h-[clamp(40px,6vmin,80px)] object-contain" 
    />
  </div>
  
</div>


        ))}
      </div>
    </section>
  );
};

export default Guide;
