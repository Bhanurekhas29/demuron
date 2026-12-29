import TabIcon from '../components/TabIcon.jsx';
import { useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { PageHeader } from '../components/Form.jsx';
import HeroForm from './home/HeroForm.jsx';
import WhoWeAreForm from './home/WhoWeAreForm.jsx';
import ExpertiseForm from './home/ExpertiseForm.jsx';
import WhatWeDoForm from './home/WhatWeDoForm.jsx';
import AdvantageForm from './home/AdvantageForm.jsx';
import CardSectionForm from './home/CardSectionForm.jsx';

// One left-side tab per home page section. All stay mounted so unsaved edits are not lost.
export default function HomePage() {
  const { admin, notify } = useOutletContext();
  const canEdit = admin.role === 'Super Admin' || Boolean(admin.permissions?.home?.edit);
  const canSee = admin.role === 'Super Admin' || Boolean(admin.permissions?.home?.view);
  const [tab, setTab] = useState('hero');
  const [aboutName, setAboutName] = useState('Who We Are');
  const [expertiseName, setExpertiseName] = useState('Our Technical Expertise');
  const [whatName, setWhatName] = useState('What We Do');
  const [advantageName, setAdvantageName] = useState('The Demuron Advantage');
  const [workName, setWorkName] = useState('Our Selected Work');
  const [ctaName, setCtaName] = useState("Let's Build Together");

  if (!canSee) return <Navigate to="/admin/dashboard" replace />;
  const tabs = [['hero', 'Hero'], ['about', aboutName], ['expertise', expertiseName], ['whatwedo', whatName], ['property', 'Property Types'], ['capability', 'Capabilities'], ['advantage', advantageName], ['work', workName], ['clients', 'Our Clients'], ['faq', 'FAQ'], ['cta', ctaName]];

  return (
    <>
      <PageHeader title="Home" description="The sections of your home page." />
      <div className="side-tabs">
        <div className="tabs" role="tablist" aria-label="Home page sections" aria-orientation="vertical">
          {tabs.map(([key, label]) => (
            <button type="button" key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><TabIcon name={key} /> <span>{label}</span></button>
          ))}
        </div>
        <div>
          <div hidden={tab !== 'hero'}><HeroForm canEdit={canEdit} notify={notify} /></div>
          <div hidden={tab !== 'about'}><WhoWeAreForm canEdit={canEdit} notify={notify} onName={setAboutName} /></div>
          <div hidden={tab !== 'expertise'}><ExpertiseForm canEdit={canEdit} notify={notify} onName={setExpertiseName} /></div>
          <div hidden={tab !== 'whatwedo'}><WhatWeDoForm canEdit={canEdit} notify={notify} onName={setWhatName} /></div>
          <div hidden={tab !== 'property'}><CardSectionForm name="property" canEdit={canEdit} notify={notify} /></div>
          <div hidden={tab !== 'capability'}><CardSectionForm name="capability" canEdit={canEdit} notify={notify} /></div>
          <div hidden={tab !== 'advantage'}><AdvantageForm canEdit={canEdit} notify={notify} onName={setAdvantageName} /></div>
          <div hidden={tab !== 'work'}><CardSectionForm name="work" canEdit={canEdit} notify={notify} onName={setWorkName} /></div>
          <div hidden={tab !== 'clients'}><CardSectionForm name="clients" canEdit={canEdit} notify={notify} /></div>
          <div hidden={tab !== 'faq'}><CardSectionForm name="faq" canEdit={canEdit} notify={notify} /></div>
          <div hidden={tab !== 'cta'}><CardSectionForm name="cta" canEdit={canEdit} notify={notify} onName={setCtaName} /></div>
        </div>
      </div>
    </>
  );
}
