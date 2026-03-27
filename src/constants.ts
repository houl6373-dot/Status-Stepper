import { Lead, FollowUpRecord, Metric, Contact } from './types';

export const LEADS: Lead[] = [
  {
    id: '1',
    name: 'Dynamic Ventures LLC',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+1 (555) 012-3456',
    status: 'TO ALLOCATED',
    icon: 'Briefcase',
  },
  {
    id: '2',
    name: 'Metro Indonesia',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+62 21 555-0987',
    status: 'TO ALLOCATED',
    icon: 'Building2',
    active: true,
  },
  {
    id: '3',
    name: 'Innovative Solutions Inc.',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+1 (555) 987-6543',
    status: 'TO ALLOCATED',
    icon: 'Rocket',
  },
  {
    id: '4',
    name: 'Creative Minds Agency',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+44 20 7946 0123',
    status: 'TO ALLOCATED',
    icon: 'Palette',
  },
  {
    id: '5',
    name: 'NextGen Innovations',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+1 (555) 246-8135',
    status: 'TO ALLOCATED',
    icon: 'Zap',
  },
  {
    id: '6',
    name: 'Visionary Tech Co.',
    company: 'Whale Future Technology Co., Ltd.',
    phone: '+81 3-5555-1212',
    status: 'TO ALLOCATED',
    icon: 'Eye',
  },
];

export const METRICS: Metric[] = [
  { label: 'Cycle Length', value: '21 Days', isPrimary: true },
  { label: 'Qualified', value: '5' },
  { label: 'Opportunity', value: '1' },
  { label: 'Sales Orders', value: '1' },
];

export const FOLLOW_UP_RECORDS: FollowUpRecord[] = [
  {
    id: '1',
    title: 'HangzhouWhale Future Tech',
    status: 'To allocated',
    description: 'Initial contact made via trade show lead. Expressed interest in engine components supply chain optimization.',
    followedBy: 'Alex Chen',
    time: '2h ago',
    active: true,
  },
  {
    id: '2',
    title: 'Shanghai Digital Innovation',
    status: 'BD Following',
    description: 'Proposal sent for the first batch of sensor modules. Waiting for technical team review.',
    followedBy: 'Sarah Lin',
    time: 'Yesterday',
  },
  {
    id: '3',
    title: 'Shenzhen Auto Systems',
    status: 'To Opportunity',
    description: 'Budget approved for FY24. Moving to contract negotiation stage next week.',
    followedBy: 'Kristi Sipes',
    time: '3 days ago',
  },
];

export const RELATED_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Emily Clark',
    initials: 'EC',
    role: 'Procurement Lead',
    priority: 'HIGH',
    engagement: '85%',
  },
  {
    id: '2',
    name: 'Sophie Bennett',
    initials: 'SB',
    role: 'Technical Director',
    priority: 'MEDIUM',
    engagement: '62%',
  },
  {
    id: '3',
    name: 'Liam Johnson',
    initials: 'LJ',
    role: 'Quality Manager',
    priority: 'LOW',
    engagement: '41%',
  },
  {
    id: '4',
    name: 'Olivia Smith',
    initials: 'OS',
    role: 'Operations VP',
    priority: 'MEDIUM',
    engagement: '12%',
  },
];
