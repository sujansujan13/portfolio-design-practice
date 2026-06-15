import React from "react";
import SectionNavigator from "./SectionNavigator";

const Hero = () => {
  return (
    <>
      <section
        id="hero"
        className="section w-full py-30 container mx-auto bg-page-background  "
      >
        <div className="space-y-4">
          <h1 className="font-display text-7xl font-medium">
            Hello I'm <br />a Front end Developer
          </h1>
          <p className="text-lg text-emerald-800 w-[50%] ">
            Fond of creating web application designs and bringing them to life
            using code & develop web designs
          </p>
          <button className="bg-[#ce2f35] px-10 py-4 text-lg">
            Creator Journey
          </button>
        </div>
        <div></div>
      </section>
    </>
  );
};

export default Hero;
