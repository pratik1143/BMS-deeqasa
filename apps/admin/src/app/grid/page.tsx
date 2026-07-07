"use client";

import DeeQasaEngine from "../../components/dbe_v2/engine/DeeQasaEngine";

export default function GridPage() {
  return (
    <div className="w-full h-[calc(100vh-64px)] bg-[#05060A] relative flex">
      <div className="flex-1 h-full w-full relative">
        <DeeQasaEngine />
      </div>
    </div>
  );
}
