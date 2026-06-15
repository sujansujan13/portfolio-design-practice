import React from "react";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import SectionNavigator from "../components/SectionNavigator";

const Home = () => {
  const sections = ["hero", "skills", "footer"];
  return (
    <div className="relative">
      <SectionNavigator sections={sections} />
      <Hero />
      <Skills />
    </div>
  );
};

export default Home;
