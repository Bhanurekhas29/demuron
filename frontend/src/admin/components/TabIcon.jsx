import { Briefcase, Sofa, Eye, Gem, ListOrdered, Megaphone, FolderOpen, Handshake, Building2, House, FileText, Image, Info, List, Mail, MousePointerClick, ShieldCheck, Share2, Users, Wrench, MapPin } from 'lucide-react';

const ICONS = {
  hero: Image, property: House, capability: Gem, faq: Info, about: Users, expertise: Wrench, whatwedo: Briefcase, advantage: ShieldCheck,
  menu: List, button: MousePointerClick, services: Wrench, contact: Mail, social: Share2,
  footerAbout: Info, form: Mail, location: MapPin, residential: Building2, facilities: Users, civil: Wrench, interior: Sofa, core: Wrench, capabilities: Gem, promise: ShieldCheck, who: Users, purpose: Eye, values: Gem, process: ListOrdered, commitment: ShieldCheck, connect: Megaphone, steps: ListOrdered, properties: House, featured: FolderOpen, cta: Megaphone, work: FolderOpen, clients: Handshake, home: House, 'about-us': Info, projects: Building2, 'contact-us': Mail,
};

export default function TabIcon({ name }) {
  const Icon = ICONS[name] ?? FileText;
  return <Icon size={18} aria-hidden="true" />;
}
