import RBBeams from "./RBBeams.jsx";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      <RBBeams
        beamWidth={1.5}
        beamHeight={28}
        beamNumber={12}
        lightColor="#1d94d4"
        speed={3.8}
        noiseIntensity={0}
        scale={0.15}
        rotation={0}
      />
    </div>
  );
}
