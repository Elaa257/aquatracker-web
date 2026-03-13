import React from "react";
import Wave from "react-wavify";

export default function BlueWave() {
  return (
    <div className="fixed bottom-0 left-0 w-full pointer-events-none z-0">
      <Wave
        fill="#8ec5ffff"
        paused={false}
        style={{ display: "flex" }}
        className="w-full h-[30dvh]"
        options={{
          height: 20,
          amplitude: 20,
          speed: 0.15,
          points: 3,
        }}
      />
    </div>
  );
}
