import usePageMeta from '../hooks/usePageMeta.js';
import { Capabilities, Faq, PropertyTypes } from '../components/NewSections.jsx';
import Hero from '../components/Hero.jsx';
import WhoWeAre from '../components/WhoWeAre.jsx';
import Expertise from '../components/Expertise.jsx';
import WhatWeDo from '../components/WhatWeDo.jsx';
import Advantage from '../components/Advantage.jsx';
import SelectedWork from '../components/SelectedWork.jsx';
import Clients from '../components/Clients.jsx';
import BuildTogether from '../components/BuildTogether.jsx';
import { useSite } from '../config/SiteContext.jsx';

export default function Home() {
  const { name } = useSite();
  usePageMeta('home', `Home | ${name}`, name);

  return (
    <>
      <Hero />
      <WhoWeAre />
      <Expertise />
      <WhatWeDo />
      <PropertyTypes />
      <Capabilities />
      <Advantage />
      <SelectedWork />
      <Clients />
      <Faq />
      <BuildTogether />
    </>
  );
}
