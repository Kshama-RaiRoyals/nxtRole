import React from "react";
import Career from "./assets/career.svg";
import Analysis from "./assets/analysis.svg";
import Course from "./assets/course.svg";
import Projects from "./assets/projects.svg";
import Portfolio from "./assets/portfolio.svg";

const features = [
  { title: "Career fit", desc: "Explore roles made for you", icon: Career },
  { title: "Skill gap analysis", desc: "Identify the skills you need to grow", icon: Analysis },
  { title: "Course recommend", desc: "Learn smarter with ai courses", icon: Course },
  { title: "Real projects", desc: "Learning to hand on experience", icon: Projects },
  { title: "Verified portfolio", desc: "Show proof of your skill", icon: Portfolio },
];

const Features: React.FC = () => {
  return (
    <section className="w-full bg-white pt-[6vh] pb-[8vh]">
  <div className="max-w-[90vw] 2xl:max-w-[80vw] mx-auto">

    {/* Heading */}
    <h2 className="text-center font-bold text-black
      text-[clamp(26px,3vw,78px)] leading-tight">
      Designed to Help You Discover, Learn, and Prove
      <span className="text-orange-500"> ●</span>
    </h2>

    <p className="text-center text-gray-600 mt-4 mx-auto
      max-w-[65ch] text-[clamp(14px,1.4vw,32px)]">
      NxtRole.ai isn’t just another career tool — it’s your AI-powered learning partner that helps you grow with purpose.
    </p>

    {/* Cards */}
    <div className="
      mt-[8vh] flex flex-wrap justify-center 
      gap-x-[3.5vw] gap-y-[6vh]">

      {features.map((f, i) => (
        <div
          key={i}
          className=" group
            bg-[#FCE8D7] rounded-2xl shadow-sm cursor-pointer
            p-[3vh] flex flex-col items-center text-center
            transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
            hover:bg-[linear-gradient(180deg,#FF8C00_0%,#FF5A00_100%)]

            w-[78vw] sm:w-[46vw] md:w-[30vw] lg:w-[26vw] xl:w-[23vw] 2xl:w-[20vw]
          "
        >
          {/* Icon  */}
          <div className="
            w-[9vw] max-w-[170px] min-w-[110px]
            h-[9vw] max-h-[170px] min-h-[110px]
            rounded-full flex items-center justify-center mb-6
            bg-[linear-gradient(180deg,#6E6B6B_0%,#ABA2A2_100%)]
            transition-all duration-500
            group-hover:bg-[linear-gradient(180deg,#FF8C00_0%,#FF5A00_100%)]">
            
            <img src={f.icon} className="w-[38%]" />
          </div>

          {/* Title */}
          <h3 className="font-bold text-black text-[clamp(18px,1.6vw,42px)]">
            {f.title}
          </h3>

          {/* Desc */}
          <p className="text-gray-700 mt-2 text-[clamp(13px,1.2vw,26px)] leading-snug">
            {f.desc}
          </p>

          {/* Arrow */}
          <div className="
            mt-6 flex items-center justify-center
            border rounded-full 
            w-[3.5vw] h-[3.5vw] max-w-[55px] max-h-[55px] min-w-[38px] min-h-[38px]
            text-[clamp(18px,1.5vw,30px)]
            transition-all duration-300 hover:bg-black hover:text-white">
            →
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


  );
};

export default Features;
