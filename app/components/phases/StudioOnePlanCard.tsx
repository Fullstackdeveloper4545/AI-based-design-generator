import React, { useState, useEffect } from "react";
import Image from "next/image";
import "./css/phases_slider.css";

type PlanCardProps = {
  title: string;
  description: string;
  details?: string[];
  options?: {
    duration: string;
    price: string;
    worth: string;
    range: number;
  }[];
  image?: string;
};

const StudioOnePlanCard: React.FC<PlanCardProps> = ({
  title,
  description,
  details,
  options,
  image,
}) => {
  const [value, setValue] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const tempValue = Number(e.target.value);
    setValue(tempValue);

    const progressValue = (tempValue / Number(e.target.max)) * 100;
    setProgress(progressValue);
    updateSliderBackground(e.target, progressValue);
  };

  const updateSliderBackground = (
    slider: HTMLInputElement,
    progressValue: number
  ) => {
    slider.style.background = `linear-gradient(to right, #2f4a73 ${progressValue}%, #ccc ${progressValue}%)`;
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
    <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-md space-y-6 relative w-full">
      <div className="flex items-center space-x-4">
        {image && (
          <div className="flex-shrink-0">
            <Image src={image} alt="Icon" width={186} height={35} />
          </div>
        )}

        <div className="bg-[#2f4a73] text-[#ECE6F1] px-5 py-2 rounded-bl-lg absolute z-10 top-0 right-0">
          Included
        </div>
      </div>

      <h2 className="text-lg font-semibold text-black mt-2">{title}</h2>

      <p className="text-sm text-gray-500">{description}</p>

      {details && (
        <ul className="list-disc list-inside text-sm text-gray-700 text-left">
          {details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      )}

      <h2 className="text-md font-semibold text-black mt-6">
        Support and Security for longer
      </h2>

      <div className="p-6 bg-white rounded-lg mt-2">
        <div className="">
          <input
            type="range"
            id="devspeed"
            className="support-slider w-full"
            value={value}
            onChange={handleInputChange}
            min="0"
            max="100"
            step={30}
          />
        </div>

        <div className="flex justify-between items-center mt-4 mb-6 text-sm md:text-lg">
          {options?.map((option, index) => (
            <div
              key={index}
              className={`flex flex-col items-center ${getStageClass(
                value,
                option.range
              )}`}
            >
              <span className="mb-1 text-md">{option.duration}</span>
              <span className="mb-0 text-md">{option.price}</span>
              <span className="mb-0 text-sm">(worth {option.worth})</span>
            </div>
          ))}
        </div>

        {/* {StudiOneplan.details.map((stage, index) => {
            if (stage.range === value) {
              return (
                <>
                  <p className="mt-4 text-black bold">*{stage.label}</p>
                  <p className=" text-gray-600">{stage.description}</p>
                </>
              );
            }
          })} */}
      </div>
    </div>
  );
};

export default StudioOnePlanCard;
