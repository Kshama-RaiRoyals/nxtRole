import React from "react";
import HeroGirl from "./assets/hero-girl.png";
import CurveTop from "./assets/curve-top.png";
import CurveBottom from "./assets/curve-bottom.png";
import CommonButton from "./Button";

export default function Hero() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div
        className="w-full px-[4vw] pt-[4vh] pb-[6vh] grid grid-cols-1 gap-[4vw] items-center"
        style={{ gridTemplateColumns: "1fr 1fr" }}
      >
        {/* LEFT */}
        <div className="text-left space-y-[2vh]">
          <h1 className="font-bold text-black leading-[1.1] text-[4vw]">
            Don’t just learn <br />
            Prove what <span className="text-orange-500">you can do</span>
          </h1>

          <p className="text-gray-600  text-[1.5vw] leading-[2.2vw] py-[2.5vh] max-w-[60vw]">
            Discover your ideal career path with AI. Get personalized insights,
            identify skill gaps, and build proof of your abilities — all in one place.
          </p>

          {/* <button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold
              px-[4vw] py-[1.8vh] rounded-full transition-all text-[1.4vw] border border-black
              inline-block ">
            See My Skill Match
          </button> */}
          <CommonButton className="bg-orange-500 hover:bg-orange-600 text-black">See My Skill Match</CommonButton>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center">
          <img src={HeroGirl} alt="Hero" className="object-contain w-[25vw]" />

          {/* TOP CURVE */}
          <img src={CurveTop} alt="curve top" className="absolute w-[7vw] top-[-2vh] right-[2vw]"/>

          {/* BOTTOM CURVE */}
          <img src={CurveBottom} alt="curve bottom" className="absolute w-[5vw] bottom-[-4vh] left-[-3vw]" />
        </div>
      </div>
    </section>
  );
}
