import React from "react";
import { RiArrowDropRightFill } from "@remixicon/react";

const Connect = () => {
  return (
    <footer
      id="footer"
      className="container mx-auto section bg-page-background  "
    >
      <div className="w-[70%] space-y-3  ">
        <h1 className="font-display text-5xl text-primary leading-tight font-medium">
          Connect with me
        </h1>
        <form className="flex flex-col space-y-7 " action="">
          <input
            className="bg-[#272a42] py-5 px-3  text-2xl  text-white placeholder:text-white "
            type="text"
            name="email"
            placeholder="Email"
          />
          <textarea
            className="bg-[#272a42] py-5 px-3 text-2xl placeholder:text-white text-white"
            type="text"
            name="message"
            placeholder="Message"
          />

          <div className="flex flex-row justify-center  bg-[#be434c] w-fit px-10 py-2 text-lg self-end text-shadow-page-background ">
            <button className="font-display font-medium   " type="submit">
              Stay Connected
            </button>
            <RiArrowDropRightFill size={50} />
          </div>
        </form>
      </div>
    </footer>
  );
};

export default Connect;
