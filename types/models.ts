export type Role = 'PRODUCER' | 'VET' | 'TRANSPORTER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Establishment {
  id: string;
  ownerId: string;
  name: string;
  location: string;
  renspa: string;
  hectares: number;
}

export type AnimalCategory = 'COW' | 'BULL' | 'CALF' | 'STEER';
export type AnimalStatus = 'HEALTHY' | 'SICK' | 'SOLD' | 'DECEASED';

export interface Animal {
  id: string;
  establishmentId: string;
  category: AnimalCategory;
  tagId: string;
  weight: number;
  status: AnimalStatus;
  lastVaccination?: string;
}

export type MovementStatus = 'PENDING' | 'IN_TRANSIT' | 'COMPLETED' | 'REJECTED';

export interface Movement {
  id: string;
  date: string;
  originId: string;
  destinationId: string;
  transporterId?: string;
  animalIds: string[];
  status: MovementStatus;
  dteNumber: string;
}

export type DocumentType = 'DTE' | 'RECIPE' | 'INVOICE' | 'LAB_RESULT' | 'OTHER';

export interface Document {
  id: string;
  establishmentId: string;
  title: string;
  type: DocumentType;
  date: string;
  url: string; // En demo será un placeholder o base64
  status: 'VALID' | 'EXPIRED' | 'PENDING';
}

export type AlertType = 'VACCINATION' | 'DOCUMENT_EXPIRY' | 'STOCK_LOW' | 'GENERAL';
export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Alert {
  id: string;
  userId: string;
  establishmentId?: string;
  type: AlertType;
  message: string;
  date: string;
  isRead: boolean;
  severity: AlertSeverity;
}

export type TransactionType = 'INCOME' | 'EXPENSE';
export type TransactionCategory = 'SALES' | 'FEED' | 'VET' | 'LOGISTICS' | 'OTHER';

export interface Transaction {
  id: string;
  establishmentId: string;
  type: TransactionType;
  category: TransactionCategory;
  amount: number;
  date: string;
  description: string;
}

export type PlanTier = 'BASIC' | 'PROFESSIONAL' | 'ENTERPRISE';

export interface SubscriptionPlan {
  id: PlanTier;
  name: string;
  price: number;
  features: string[];
  isPopular?: boolean;
}
