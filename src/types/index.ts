export interface Client {
  id: string;
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
  address: string;
  photo?: string;
  prescription: Prescription;
  createdAt: string;
}

export interface Prescription {
  odSpherical: string;
  odCylindrical: string;
  odAxis: string;
  osSpherical: string;
  osCylindrical: string;
  osAxis: string;
  addition: string;
  height: string;
  dnpOd: string;
  dnpOs: string;
  lensType: string;
  material: string;
  frameFormat: string;
  treatments: string[];
  problem: string;
  observations: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  time: string;
  type: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  notes: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  description: string;
  amount: number;
  date: string;
  clientId?: string;
  clientName?: string;
  status: 'paid' | 'pending' | 'overdue';
  category: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  supplier: string;
}

export const TREATMENTS = [
  'Antirreflexo',
  'Blue Light',
  'Transitions',
  'Fotossensível',
  'UV400',
  'Anti risco',
  'Polarizado',
  'Filtro azul premium',
] as const;

export const LENS_TYPES = [
  'Visão Simples',
  'Bifocal',
  'Multifocal',
  'Multifocal Progressivo',
] as const;

export const MATERIALS = [
  'CR-39',
  'Policarbonato',
  'Trivex',
  'Alto Índice 1.67',
  'Alto Índice 1.74',
] as const;

export const FRAME_FORMATS = [
  'Oval',
  'Redondo',
  'Retangular',
  'Quadrado',
  'Aviador',
  'Cat Eye',
  'Wayfarer',
] as const;
