import React, { useEffect, useState } from "react";
import Image from "next/image"
import "./Sliders.css";

import { AllFormData, SetData } from "../../types/onboarding";

const SizeSlider = ({
  data,
  setData,
}: {
  data: AllFormData;
  setData: SetData;
}) => {
  const [value, setValue] = useState(() => {
    if (data?.companySize.range) return data.companySize.range;
    return 45;
  });
  const [progress, setProgress] = useState(() => {
    if (data?.companySize.range) return (data.companySize.range / 100) * 100;
    return (45 / 100) * 100;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    let tempValue = Number(e.target.value);
    // for responsoveness we need to increse this in smaller devices
    if (tempValue < 15) tempValue = 15;
    // update parent state
    const label = getCompanySizeLabel(tempValue);
    setValue(tempValue);
    setData((prev) => ({
      ...prev,
      companySize: { range: tempValue, label },
    }));

    const progressValue = (tempValue / Number(e.target.max)) * 100;
    setProgress(progressValue);
    updateSliderBackground(e.target, progressValue);
    // console.log(tempValue, label);
  };

  const updateSliderBackground = (
    slider: HTMLInputElement,
    progressValue: number
  ) => {
    slider.style.background = `linear-gradient(to right, #002699 ${progressValue}%, #ccc ${progressValue}%)`;
  };

  useEffect(() => {
    const slider = document.querySelector(".size-slider") as HTMLInputElement;
    if (slider) {
      updateSliderBackground(slider, progress);
    }
  }, [progress]);

    const getCompanySizeLabel = (value: number) => {
      if (value <= 19) return "1 - 10";
      if (value <= 39) return "10 - 50";
      if (value <= 64) return "50 - 250";
      if (value <= 90) return "250 - 1000";
      // if (value <= 90) return "+1000";
      return "+1000";
    };

  return (
    <div className="w-full max-w-[663px] mx-auto px-0">
      <div
        className="bg-white p-6 rounded-[16px] shadow-lg"
        style={{ boxShadow: "-1px 1px 7.8px 11px rgba(0, 0, 0, 0.12)" }}
      >
        <h2 className="text-xl text-black mb-20 text-center md:text-left">
          {/* <h2 className="text-xl text-black mb-20"> */}
          What is the size of your company?{" "}
        </h2>

        <div className="w-full relative">
          <input
            type="range"
            min="0"
            max="100"
            step={5}
            value={value}
            className="size-slider"
            onChange={handleInputChange}
          />
          <Image
            src="/lefthand.png"
            alt="Left Hand Icon"
            width={39}
            height={79}
            className="bg-white absolute left-0 -top-[13.4px] transform -translate-y-1/2 text-blue-500 text-2x"
          />
        </div>

        <div className="flex justify-between items-center mt-4 mb-6 text-sm md:text-lg">
          <span className={`${value <= 19 ? "text-black" : "text-gray-400"}`}>
            <span className="hidden sm:inline">1 - 10</span>
            <span className="sm:hidden">1-10</span>
          </span>
          <span
            className={`${
              value > 19 && value <= 39 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">10 - 50</span>
            <span className="sm:hidden">10-50</span>
          </span>
          <span
            className={`${
              value > 39 && value <= 64 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">50 - 100</span>
            <span className="sm:hidden">50-250</span>
          </span>
          <span
            className={`${
              value > 64 && value <= 90 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">100 - 250</span>
            <span className="sm:hidden">100-250</span>
          </span>
          <span
            className={`${
              value > 90 && value <= 100 ? "text-black" : "text-gray-400"
            }`}
          >
            1000+
          </span>
        </div>
      </div>
    </div>
  );
};

export default SizeSlider;
