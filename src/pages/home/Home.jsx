import React from 'react'
import Hero from '../../components/Home-Sections/Hero';
import OurMission from '../../components/Home-Sections/OurMission';
import History from '../../components/Home-Sections/History';
import GymPlans from '../../components/Home-Sections/GymPlans';


export default function Home() {
  return (
    <div className="w-full flex flex-col gap-8">
      <Hero  />
      <OurMission />
      <History />
      <GymPlans />
      </div>
  );
}
