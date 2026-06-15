import React, { useEffect, useState } from "react";

const SectionNavigator = ({ sections }) => {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className="fixed right-50 top-1/3 -translate-y-0.5 flex flex-col items-canter ">
        {sections.map((id, index) => {
          return (
            <div className="flex flex-col items-center">
              <button
                onClick={() => {
                  scrollToSection(id);
                }}
                className={`w-5 h-5 rounded-full border-2 transition-all ${active === id ? "bg-[#a02028] border-[#b14a51] scale-100" : "bg-page-background"}`}
              />
              {index !== sections.length - 1 && (
                <div className="w-0.5 h-16 bg-gray-500 my-0" />
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default SectionNavigator;
