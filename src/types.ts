export interface Lead {
  id: string;
  name: string;
  company: string;
  phone: string;
  status: string;
  icon: string;
  active?: boolean;
}

export interface FollowUpRecord {
  id: string;
  title: string;
  status: string;
  description: string;
  followedBy: string;
  time: string;
  active?: boolean;
}

export interface Metric {
  label: string;
  value: string;
  isPrimary?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  initials: string;
  role: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  engagement: string;
}
