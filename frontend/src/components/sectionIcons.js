import { Building2, House, Sofa, Warehouse, Zap, ClipboardCheck, Cog, DraftingCompass, Eye, Handshake, HardHat, Lightbulb, MessagesSquare, ShieldCheck, Target, UserCheck, Users, Wrench } from 'lucide-react';

// Icons a card can use; the admin picks from this list.
export const ICONS = {
  building: [Building2, 'Building'], handshake: [Handshake, 'Handshake'], bulb: [Lightbulb, 'Light bulb'], gear: [Cog, 'Gear'],
  chat: [MessagesSquare, 'Chat'], compass: [DraftingCompass, 'Drafting compass'], worker: [HardHat, 'Worker helmet'], clipboard: [ClipboardCheck, 'Checklist'],
  shield: [ShieldCheck, 'Shield'], team: [Users, 'Team'], customer: [UserCheck, 'Customer'], wrench: [Wrench, 'Wrench'], eye: [Eye, 'Eye'],
  home: [House, 'Portable building'], warehouse: [Warehouse, 'Warehouse'], bolt: [Zap, 'Electric bolt'], sofa: [Sofa, 'Sofa'],
  target: [Target, 'Target'],
};
