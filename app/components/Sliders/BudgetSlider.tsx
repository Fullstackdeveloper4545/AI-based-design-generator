import React, { useEffect, useState } from "react";
import Image from "next/image";
import "./Sliders.css";

import { AllFormData, SetData } from "../../types/onboarding";

const BudgetSlider = ({
  data,
  setData,
}: {
  data: AllFormData;
  setData: SetData;
}) => {
  const [value, setValue] = useState(() => {
    if (data?.budget.range) return data.budget.range;
    return 42;
  });
  const [progress, setProgress] = useState(() => {
    if (data?.budget.range) return (data.budget.range / 100) * 100;
    return (42 / 100) * 100;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    let tempValue = Number(e.target.value);
    if (tempValue < 15) tempValue = 15;
    setValue(tempValue);
    // update parent state
    const label = getprojectBudgetabel(tempValue);
    setValue(tempValue);
    setData((prev) => ({
      ...prev,
      budget: { range: tempValue, label },
    }));
    const progressValue = (tempValue / Number(e.target.max)) * 100;
    setProgress(progressValue);
    updateSliderBackground(e.target, progressValue);
    // console.log(tempValue);
  };

  const updateSliderBackground = (
    slider: HTMLInputElement,
    progressValue: number
  ) => {
    slider.style.background = `linear-gradient(to right, #002699 ${progressValue}%, #ccc ${progressValue}%)`;
  };

  useEffect(() => {
    const slider = document.querySelector(".budget-slider") as HTMLInputElement;
    if (slider) {
      updateSliderBackground(slider, progress);
    }
  }, [progress]);

  const getprojectBudgetabel = (value: number) => {
    if (value <= 25) return "Less than $5000";
    if (value <= 50) return "$5000 to $25000";
    if (value <= 75) return "$25000 to $50000";
    return "$50000 +";
  };

  return (
    <div className="w-full max-w-[663px] mx-auto px-0">
      <div
        className="bg-white p-6 rounded-[16px] shadow-lg"
        style={{ boxShadow: "-1px 1px 7.8px 11px rgba(0, 0, 0, 0.12)" }}
      >
        <h2 className="text-xl text-black mb-20 text-center md:text-left">
          How much do you expect to spend?
        </h2>

        <div className="w-full relative">
          <input
            type="range"
            min="0"
            max="100"
            step={5}
            value={value}
            className="budget-slider"
            onChange={handleInputChange}
          />
          <Image
            src="/start_budget.png"
            alt="Left Hand Icon"
            width={39}
            height={79}
            className="bg-white absolute left-0 -top-[7px] transform -translate-y-1/2 text-blue-500 text-2x"
          />
        </div>
        <div className="flex justify-between items-center mt-4 mb-6 text-sm md:text-[16px]">
          <span className={`${value <= 25 ? "text-black" : "text-gray-400"}`}>
            <span className="hidden sm:inline">Less than $5000</span>
            <span className="sm:hidden">{"~$5k"}</span>
          </span>
          <span
            className={`${
              value > 25 && value <= 50 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">$5000 to $25000</span>
            <span className="sm:hidden">$5-$25k</span>
          </span>
          <span
            className={`${
              value > 50 && value <= 75 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">$25000 to $50000</span>
            <span className="sm:hidden">$25k-$50k</span>
          </span>
          <span
            className={`${
              value > 75 && value <= 100 ? "text-black" : "text-gray-400"
            }`}
          >
            <span className="hidden sm:inline">+$50000</span>
            <span className="sm:hidden">+$50k</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default BudgetSlider;
