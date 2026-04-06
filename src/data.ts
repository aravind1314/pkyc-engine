export type AlertStatus = 'In Review' | 'Open';
export type AlertType = 'B2B' | 'Retail';

export interface Alert {
  id: string;
  name: string;
  type: AlertType;
  score: number;
  trend: number;
  trigger: string;
  sla: string;
  status: AlertStatus;
  iconType: 'building' | 'user' | 'globe';
}

export const mockAlerts: Alert[] = [
  {
    id: 'ENT-992-BX8',
    name: 'Acme Corp',
    type: 'B2B',
    score: 85,
    trend: 25,
    trigger: 'Adverse Media Match',
    sla: '2h 15m remaining',
    status: 'In Review',
    iconType: 'building',
  },
  {
    id: 'USR-123-ABC',
    name: 'John Doe',
    type: 'Retail',
    score: 62,
    trend: 12,
    trigger: 'Unusual Cross-Border Wire',
    sla: '6h 30m',
    status: 'Open',
    iconType: 'user',
  },
  {
    id: 'ENT-445-XYZ',
    name: 'Global Logistics Ltd',
    type: 'B2B',
    score: 92,
    trend: 45,
    trigger: 'UBO Change',
    sla: '1h 05m remaining',
    status: 'In Review',
    iconType: 'globe',
  },
  {
    id: 'USR-789-DEF',
    name: 'Sarah Smith',
    type: 'Retail',
    score: 35,
    trend: -5,
    trigger: 'Address Update',
    sla: '24h 00m',
    status: 'Open',
    iconType: 'user',
  },
];
