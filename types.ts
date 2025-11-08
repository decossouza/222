export interface Transaction {
  id: number;
  amount: number;
  date: Date;
  status: 'Concluído' | 'Pendente' | 'Falhou';
}

// Fix: Define and export BonusCategory enum to resolve type error in BonusCenter.tsx
export enum BonusCategory {
  Daily = 'daily',
  Growth = 'growth',
  LimitedTime = 'limited-time',
  Special = 'special',
}

// Fix: Define BonusStatus type based on usage in BonusCard.tsx
export type BonusStatus = 'available' | 'check-in' | 'claimed' | 'in-progress' | 'unavailable';

// Fix: Define and export Bonus interface to resolve type error in BonusCard.tsx and BonusCenter.tsx
export interface Bonus {
  id: number;
  title: string;
  description: string;
  reward: string;
  status: BonusStatus;
  category: BonusCategory;
  isHot?: boolean;
  progress?: number;
  total?: number;
}
