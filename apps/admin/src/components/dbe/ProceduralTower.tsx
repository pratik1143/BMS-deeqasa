import { useDBEStore } from "./BuildingHierarchyStore";
import FloorGroup from "./FloorGroup";

export default function ProceduralTower() {
  const floors = useDBEStore(state => state.floors);
  const width = useDBEStore(state => state.width);
  const depth = useDBEStore(state => state.depth);
  const podiumHeight = useDBEStore(state => state.podiumHeight);
  
  const floorHeight = 3.6;

  return (
    <group position={[0, 0.2, 0]}>
      {Array.from({ length: floors }).map((_, i) => {
        const isPodium = i < podiumHeight;
        // Podium might be wider than the main tower shaft
        const currentWidth = isPodium ? width + 10 : width;
        const currentDepth = isPodium ? depth + 10 : depth;
        
        return (
          <FloorGroup
            key={i}
            floorIndex={i}
            width={currentWidth}
            depth={currentDepth}
            yOffset={i * floorHeight}
            isPodium={isPodium}
          />
        );
      })}
    </group>
  );
}
