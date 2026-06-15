import React from "react";

const SkillCard = ({ image, title, description }) => {
  return (
    <div className="p-8  w-63 h-60 bg-[#2a2e40] space-y-2  ">
      <div className="w-10 h-10 overflow-hidden rounded-full ">
        <img className="w-full h-full object-cover" src={image} alt="" />
      </div>
      <h4 className="pt-3 font-display text-sm font-semibold text-neutral-200">
        {title}
      </h4>
      <p className="font-display text-xs text-neutral-300">{description}</p>
    </div>
  );
};

export default SkillCard;
