"use client";

import { useState, useEffect } from "react";
import "./css/phases_slider.css";

interface PaymentSummary {
  totalCost: number;
  phases: string[];
  speedMultiplier: number; 
}

type Stage = {
  label: string;
  range: number;
  duration: string;
  cost: string;
  description: string;
};

interface Speed {
  speed: string;
}

interface SpeedProps {
  setSpeed: React.Dispatch<React.SetStateAction<Speed>>;
  setPaymentSummary: React.Dispatch<React.SetStateAction<PaymentSummary>>;
  paymentSummary: PaymentSummary;
}

const DevelopmentSpeed: React.FC<SpeedProps> = ({
  setSpeed,
  setPaymentSummary,
  paymentSummary,
}) => {
  const [value, setValue] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);


  const updateSliderBackground = (
    slider: HTMLInputElement,
    progressValue: number
  ) => {
    slider.style.background = `linear-gradient(to right, #2f4a73 ${progressValue}%, #ccc ${progressValue}%)`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const tempValue = Number(e.target.value);
    setValue(tempValue);

    const progressValue = (tempValue / Number(e.target.max)) * 100;
    setProgress(progressValue);
    updateSliderBackground(e.target, progressValue);

    const selectedStage = stages.find((stage) => stage.range === tempValue);
    if (selectedStage) {
      setSpeed({ speed: selectedStage.duration });

      // Determine the multiplier
      const multiplier =
        selectedStage.range === 0
          ? 0.9
          : selectedStage.range === 25
          ? 0.95
          : selectedStage.range === 50
          ? 1
          : selectedStage.range === 75
          ? 1.2
          : selectedStage.range === 100
          ? 1.3
          : 1;

      // Update payment summary with totalCost and speedMultiplier
      setPaymentSummary((prevSummary) => ({
        ...prevSummary,
        speedMultiplier: multiplier, 
      }));
    }
  };

  const getStageClass = (value: number, range: number): string => {
    return value === range ? "text-[#2f4a73]" : "text-gray-400";
  };

  useEffect(() => {
    const slider = document.querySelector(".users-slider") as HTMLInputElement;
    if (slider) {
      updateSliderBackground(slider, progress);
    }
  }, [progress]);

  return (
    <>
      <div className="flex items-center gap-2 mb-6 mt-16">
        <h1 className="font-inter text-[26px] text-black">Development Speed</h1>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md mt-6">
        <div className="">
          <input
            type="range"
            id="devspeed"
            className="w-full srok-slider"
            value={value}
            onChange={handleInputChange}
            min="0"
            max="100"
            step={25}
          />
        </div>

        <div className="flex justify-between items-center mt-4 mb-6 text-sm md:text-lg">
          {stages.map((stage, index) => (
            <div
              key={index}
              className={`flex flex-col items-center ${getStageClass(
                value,
                stage.range
              )}`}
            >
              <span className="mb-1 text-md">{stage.label}</span>
              <span className="mb-0 text-sm">{stage.duration}</span>
            </div>
          ))}
        </div>

        {stages.map((stage, index) => {
          if (stage.range === value) {
            return (
              <div key={index}>
                <p className="mt-4 text-black bold">*{stage.label}</p>
                <p className=" text-gray-600">{stage.description}</p>
              </div>
            );
          }
        })}
      </div>
    </>
  );
};

export default DevelopmentSpeed;

const stages: Stage[] = [
  {
    label: "Relaxed",
    range: 0,
    duration: "22 weeks",
    cost: "$93,543.07",
    description:
      "Our most budget-friendly option for those who aren’t in a hurry.",
  },
  {
    label: "Slow",
    range: 25,
    duration: "20 weeks",
    cost: "$104,768.24",
    description:
      "A slower pace for those who need a bit more time but still want reasonable pricing.",
  },
  {
    label: "Standard",
    range: 50,
    duration: "18 weeks",
    cost: "$116,928.84",
    description:
      "The middle ground for those seeking balance between cost and time.",
  },
  {
    label: "Fast",
    range: 75,
    duration: "16 weeks",
    cost: "$175,393.25",
    description: "For those who need a quicker solution with higher costs.",
  },
  {
    label: "Speedy",
    range: 100,
    duration: "13 weeks",
    cost: "$233,857.66",
    description:
      "The fastest option for those who need urgent delivery, with premium pricing.",
  },
];
