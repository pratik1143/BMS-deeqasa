import { create } from "zustand";

interface DBEV2State {
  hoveredElement: string | null;
  selectedElement: string | null;
  explodedState: number; // 0 = closed, 1 = exploded
  
  // Environment
  envMode: 'day' | 'night' | 'rain';
  
  // Generation Params
  preset: string | null; // e.g., 'office', 'hospital', null for procedural
  floors: number;
  width: number;
  depth: number;
  height: number;
  glassRatio: number;
  concreteRatio: number;
  facadeStyle: 'corporate' | 'luxury' | 'brutalist';
  roofType: 'flat' | 'helipad' | 'hvac';
  podium: boolean;
  parkingLevels: number;
  
  setParams: (params: Partial<DBEV2State>) => void;
}

export const useDBEV2Store = create<DBEV2State>((set) => ({
  hoveredElement: null,
  selectedElement: null,
  explodedState: 0,
  envMode: 'day',
  
  preset: null,
  floors: 40,
  width: 6,
  depth: 6,
  height: 4.0,
  glassRatio: 0.8,
  concreteRatio: 0.2,
  facadeStyle: 'corporate',
  roofType: 'hvac',
  podium: true,
  parkingLevels: 3,
  
  setParams: (params) => set((state) => ({ ...state, ...params }))
}));
