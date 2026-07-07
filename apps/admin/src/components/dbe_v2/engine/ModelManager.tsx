import { useDBEV2Store } from "./BuildingHierarchyStore";
import ProceduralGenerator from "./ProceduralGenerator";
// import HospitalPreset from "../presets/HospitalPreset";

export default function ModelManager() {
  const preset = useDBEV2Store(state => state.preset);

  // In the future, we can route to handcrafted presets here
  // if (preset === 'hospital') return <HospitalPreset />;
  // if (preset === 'office') return <OfficePreset />;
  
  // Fallback to the powerful Procedural Generator
  return <ProceduralGenerator />;
}
