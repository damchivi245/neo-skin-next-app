import React from "react";

const Banner = () => {
  return (
    <section className="relative  bg-black">
      <div className="pt-2 h-[85vh] w-full">
        <div className="absolute justify-center items-center flex inset-0 text-5xl md:text-8xl lg:text-[200px] text-zinc-900  ">
          <h1 className="p-2 border border-zinc-700 uppercase">
            NeoSkin Design
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Banner;
