import react, { useState } from "react";

import lightOff from "../../image/pic_bulboff.png";
import lightOn from "../../image/pic_bulbon.png"
export default function UseStateLightBulb() {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => {
    setIsOn(!isOn);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <img
        src={
          isOn
            ? lightOn
            : lightOff
        }
        alt="Light bulb"
        className="w-40 h-40 mb-4"
      />
      <button
        onClick={toggleLight}
        className="px-4 py-2 rounded-2xl bg-yellow-400 shadow-lg hover:bg-yellow-500 transition"
      >
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}


