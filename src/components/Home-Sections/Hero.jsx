import React from 'react'
import banner from "../../assets/home/videos/banner.mp4";
import OurMission from './OurMission';
export default function 
() {
  return (
      <section className="hero relative h-screen overflow-hidden">
          {/* Video */}
          <video autoPlay loop muted playsInline className="absolute top-0 left-0 w-full h-full object-cover">
              <source src={banner} type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold">
                  {" "}
                  <span
                      className="text-6xl font-extrabold text-transparent 
                      md:text-8xl
[-webkit-text-stroke:2px_#F2FD84] 
drop-shadow-[0_0_10px_#F2FD84]">
                      ACHIVE MORE{" "}
                  </span>{" "}
                  THAN JUST FITNESS
              </h1>

              <p className="mt-4 max-w-xl  text-lg md text-gray-300">Combine strength, flexibility, and endurance in a community that values well-rounded health and supportive growth.</p>

              <div className="flex gap-4 mt-6">
                  <button className="bg-[#F2FD84] text-black px-6 py-3 rounded hover:opacity-80 transition">START NOW</button>

                  <button className="border border-white px-6 py-3 rounded hover:bg-white hover:text-black transition">JOIN FREE TRIAL</button>
              </div>
          </div>
      </section>
  );
}
