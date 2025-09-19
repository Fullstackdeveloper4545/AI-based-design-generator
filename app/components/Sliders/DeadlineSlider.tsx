import React, { useEffect, useState } from "react";
import "./Sliders.css";

import { AllFormData, SetData } from "../../types/onboarding";

const DeadlineSlider = ({
  data,
  setData,
}: {
  data: AllFormData;
  setData: SetData;
}) => {
  const [value, setValue] = useState(() => {
    if (data?.deadline.range) return data.deadline.range;
    return 42;
  });
  const [progress, setProgress] = useState(() => {
    if (data?.deadline.range) return (data.deadline.range / 100) * 100;
    return (42 / 100) * 100;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const tempValue = Number(e.target.value);
    setValue(tempValue);
    const label = getProjectDurationLabel(tempValue);
    setValue(tempValue);
    setData((prev) => ({
      ...prev,
      deadline: { range: tempValue, label },
    }));
    const progressValue = (tempValue / Number(e.target.max)) * 100;
    setProgress(progressValue);
    updateSliderBackground(e.target, progressValue);
  };

  const updateSliderBackground = (
    slider: HTMLInputElement,
    progressValue: number
  ) => {
    slider.style.background = `linear-gradient(to right, #002699 ${progressValue}%, #ccc ${progressValue}%)`;
  };

  useEffect(() => {
    const slider = document.querySelector(
      ".deadline-slider"
    ) as HTMLInputElement;
    if (slider) {
      updateSliderBackground(slider, progress);
    }
  }, [progress]);

    const getProjectDurationLabel = (value: number) => {
      if (value <= 17) return "Less than 2 months";
      if (value <= 34) return "2 - 6 months";
      if (value <= 51) return "6 - 12 months";
      if (value <= 68) return "12 - 24 months";
      if (value <= 85) return "24 months+";
      return "Not Sure";
    };

  return (
    <div className="w-full max-w-[663px] mx-auto px-0">
      <div
        className="bg-white p-6 rounded-[16px] shadow-lg"
        style={{ boxShadow: "-1px 1px 7.8px 11px rgba(0, 0, 0, 0.12)" }}
      >
        <h2 className="text-xl text-black mb-20 text-center md:text-left">
          How many months do you need in order to optimize it?
        </h2>

        <div className="w-full">
          <input
            type="range"
            min="0"
            max="100"
            step={4}
            value={value}
            className="deadline-slider"
            onChange={handleInputChange}
          />
        </div>
        <div className="flex justify-between items-center mt-4 mb-6 text-sm md:text-lg">
          <span className={`${value <= 17 ? "text-black" : "text-gray-400"}`}>
            <span className="hidden sm:inline">Less than 2 months</span>
            <span className="sm:hidden">{"~2"}</span>
          </span>
          <span
            className={`${
              value > 17 && value <= 34 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">2 - 6 months</span>
            <span className="sm:hidden">2-6</span>
          </span>
          <span
            className={`${
              value > 34 && value <= 51 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">6 - 12 months</span>
            <span className="sm:hidden">6-12</span>
          </span>
          <span
            className={`${
              value > 51 && value <= 68 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">12 - 24 months</span>
            <span className="sm:hidden">12-24</span>
          </span>
          <span
            className={`${
              value > 68 && value <= 85 ? "text-black" : "text-gray-400"
            }`}
          >
            +24
          </span>
          <span className={`${value > 85 ? "text-black" : "text-gray-400"}`}>
            Not Sure
          </span>
        </div>
      </div>
    </div>
  );
};

export default DeadlineSlider;
