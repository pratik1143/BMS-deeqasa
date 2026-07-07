import { create } from "zustand";

interface DBEState {
  hoveredFloor: number | null;
  selectedFloor: number | null;
  explodedState: number; // 0 = closed, 1 = fully exploded
  
  setHoveredFloor: (floor: number | null) => void;
  setSelectedFloor: (floor: number | null) => void;
  setExplodedState: (state: number) => void;
  
  // God-level params
  floors: number;
  width: number;
  depth: number;
  glassPercentage: number;
  concretePercentage: number;
  podiumHeight: number;
  
  setParams: (params: Partial<DBEState>) => void;
}

export const useDBEStore = create<DBEState>((set) => ({
  hoveredFloor: null,
  selectedFloor: null,
  explodedState: 0,
  
  setHoveredFloor: (floor) => set({ hoveredFloor: floor }),
  setSelectedFloor: (floor) => set({ selectedFloor: floor }),
  setExplodedState: (state) => set({ explodedState: state }),
  
  floors: 30,
  width: 5,
  depth: 5,
  glassPercentage: 80,
  concretePercentage: 20,
  podiumHeight: 3,
  
  setParams: (params) => set((state) => ({ ...state, ...params }))
}));
