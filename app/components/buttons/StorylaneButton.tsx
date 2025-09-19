import React, { useEffect } from "react";
import "./StorylaneButton.css"; // Ensure this file contains your button CSS

const StorylaneButton = () => {
  useEffect(() => {
    // Dynamically load the Storylane script
    const script = document.createElement("script");
    script.src = "https://js.storylane.io/js/v2/storylane.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Handler to trigger Storylane.Play
  const handleTakeTour = () => {
    //@ts-expect-error - for deploy
    if (window.Storylane) {
      //@ts-expect-error - for deploy
      window.Storylane.Play({
        type: "popup",
        demo_type: "image",
        width: 2560,
        height: 1289.0566037735848,
        scale: "0.95",
        demo_url: "https://app.storylane.io/demo/vxph3eqt0znj?embed=popup",
        padding_bottom: "calc(50.35% + 25px)",
      });
    } else {
      console.error("Storylane script not loaded yet.");
    }
  };

return (
  <div className="flex flex-col justify-end items-center mb-2 pr-48">
    <button
      className="shimmer2 glow-button bg-[#314358]"
      onClick={handleTakeTour}
    >
      <span>HELP</span>
    </button>
  </div>
);
};

export default StorylaneButton;
