import { useState } from 'react';
import { Navigate, useOutletContext } from 'react-router-dom';
import { PageHeader } from '../components/Form.jsx';
import TabIcon from '../components/TabIcon.jsx';
import PageSectionForm from './PageSectionForm.jsx';

const PAGES = {
  'contact-us': { title: 'Contact Us', tabs: [['hero', 'Hero'], ['form', 'Get in Touch'], ['steps', 'What Happens Next'], ['location', 'Our Location'], ['faq', 'FAQ'], ['connect', 'Connect Banner']] },
  projects: { title: 'Projects', tabs: [['hero', 'Hero'], ['residential', 'Property Maintenance'], ['facilities', 'Facilities & Manpower'], ['civil', 'Civil Construction'], ['interior', 'Interior Fit-Out'], ['faq', 'FAQ'], ['connect', 'Connect Banner']] },
  'about-us': { title: 'About Us', tabs: [['hero', 'Hero'], ['who', 'Who We Are'], ['purpose', 'Vision & Mission'], ['values', 'What Defines Us'], ['process', 'How We Work'], ['commitment', 'Our Commitment'], ['faq', 'FAQ'], ['connect', 'Connect Banner']] },
  services: { title: 'Services', tabs: [['hero', 'Hero'], ['core', 'Core Services'], ['capabilities', 'Capabilities'], ['properties', 'Properties'], ['process', 'Enquiry Steps'], ['featured', 'Featured Projects'], ['promise', 'Our Commitment'], ['faq', 'FAQ'], ['connect', 'Connect Banner']] },
};

// One left-side tab per section. All stay mounted so unsaved edits are not lost.
export default function SectionsPage({ page }) {
  const { admin, notify } = useOutletContext();
  const can = (action) => admin.role === 'Super Admin' || Boolean(admin.permissions?.[page]?.[action]);
  const [tab, setTab] = useState('hero');
  const { title, tabs } = PAGES[page];

  if (!can('view')) return <Navigate to="/admin/dashboard" replace />;

  return (
    <>
      <PageHeader title={title} description={`The sections of your ${title} page.`} />
      <div className="side-tabs">
        <div className="tabs" role="tablist" aria-label={`${title} page sections`} aria-orientation="vertical">
          {tabs.map(([key, label]) => (
            <button type="button" key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)}><TabIcon name={key} /> <span>{label}</span></button>
          ))}
        </div>
        <div>
          {tabs.map(([key]) => (
            <div key={key} hidden={tab !== key}><PageSectionForm page={page} name={key} canEdit={can('edit')} notify={notify} /></div>
          ))}
        </div>
      </div>
    </>
  );
}
