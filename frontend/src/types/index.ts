export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'client' | 'barber';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
}

export interface QueueItem {
  id: string;
  clientId: string;
  clientName: string;
  serviceId: string;
  serviceName: string;
  barberId?: string;
  barberName?: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
  estimatedStartTime: string;
  joinedAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalVisits: number;
  lastVisit: string;
  loyaltyPoints: number;
}

export interface DashboardStats {
  dailyRevenue: number;
  activeQueue: number;
  completedToday: number;
  occupancyRate: number;
}