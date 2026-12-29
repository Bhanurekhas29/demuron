import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import WhoWeAre from '../components/WhoWeAre.jsx';
import Expertise from '../components/Expertise.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import Advantage from '../components/Advantage.jsx';
import SelectedWork from '../components/SelectedWork.jsx';
import Clients from '../components/Clients.jsx';
import BuildTogether from '../components/BuildTogether.jsx';
import { useSite } from '../config/SiteContext.jsx';

// The other home page sections are added one at a time.
export default function Home() {
  const { name } = useSite();
  useEffect(() => {
    document.title = `Home | ${name}`;
  }, [name]);

  return (
    <>
      <Hero />
      <WhoWeAre />
      <Expertise />
      <WhatWeDo />
      <Advantage />
      <SelectedWork />
      <Clients />
      <BuildTogether />
    </>
  );
}
