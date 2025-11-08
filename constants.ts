// Fix: Import BonusCategory to define TABS with correct types
import { BonusCategory } from './types';

// Fix: Define and export TABS constant to make this file a module and provide data for BonusCenter.tsx
export const TABS = [
  { id: BonusCategory.Daily, label: 'Diário' },
  { id: BonusCategory.Growth, label: 'Crescimento' },
  { id: BonusCategory.LimitedTime, label: 'Tempo Limitado' },
  { id: BonusCategory.Special, label: 'Especial' },
];
