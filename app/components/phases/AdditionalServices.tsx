"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import "./css/phases_slider.css";

const AdditionalServices = () => {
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
    <>
      <h1 className="text-black font-hoves text-[32px] font-normal leading-[47.12px] text-left decoration-current decoration-skip-ink-none mt-20 mb-6">
        Additional Services
      </h1>
      <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-md space-y-6 relative w-full">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <Image src="/juzni.png" alt="Icon" width={186} height={35} />
          </div>

          <button className="bg-[#2f4a73] text-[#ECE6F1] px-4 py-2 rounded-sm ">
            Cloud
          </button>
        </div>
        <div className="absolute z-10 -top-1 right-5 flex items-start gap-3">
          <span className="text-[#2f4a73]">worth $ 863.47/month</span>
          <button className="bg-[#F37375] text-[#ECE6F1] px-8 py-3 rounded-lg  text-[30px]">
            <svg
              width="20"
              height="23"
              viewBox="0 0 20 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.75 22.25C3.0625 22.25 2.47396 22.0106 1.98438 21.5319C1.49479 21.0532 1.25 20.4778 1.25 19.8056V3.91667H0V1.47222H6.25V0.25H13.75V1.47222H20V3.91667H18.75V19.8056C18.75 20.4778 18.5052 21.0532 18.0156 21.5319C17.526 22.0106 16.9375 22.25 16.25 22.25H3.75ZM16.25 3.91667H3.75V19.8056H16.25V3.91667ZM6.25 17.3611H8.75V6.36111H6.25V17.3611ZM11.25 17.3611H13.75V6.36111H11.25V17.3611Z"
                fill="#ECE6F1"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-4 mt-4">
          <h2 className="text-lg font-semibold text-black mt-2">
            The price shown includes Studio One for 1 year. Here’s what you’ll
            get:
          </h2>
          <ul className="list-disc list-inside text-sm text-gray-700 text-left">
            <li>Up to 20% off your cloud bills each month</li>
            <li>World-class analytics to optimise your business</li>
            <li>
              Best-in-class multicloud including AWS, Digital Ocean, Azure &
              more
            </li>
          </ul>
        </div>

        <a href="#" className="text-[#2f4a73] text-sm font-semibold">
          Learn more &gt;
        </a>

        <h2 className="text-md font-semibold text-black mt-6">
          Number of users
        </h2>
        <div className="p-6 bg-white rounded-lg mt-2">
          <div className="">
            <input
              type="range"
              id="devspeed"
              className="users-slider w-full"
              value={value}
              onChange={handleInputChange}
              min="0"
              max="100"
              step={33.3}
            />
          </div>

          <div className="flex justify-between items-center mt-4 mb-1 text-sm md:text-lg">
            {usersNumber?.map((option, index) => (
              <div
                key={index}
                className={`flex flex-col items-center ${getStageClass(
                  value,
                  option.range
                )}`}
              >
                <span className="mb-1 text-md">{option.users}</span>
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

        <ul className="list-disc list-inside text-sm text-gray-700 text-left">
          <li>
            This is an estimated price for cloud hosting and will vary according
            to usage.
          </li>
        </ul>
      </div>
    </>
  );
};

export default AdditionalServices;

const usersNumber = [
  {
    users: "0-500",
    range: 0,
  },
  {
    users: "500-5k",
    range: 33.3,
  },
  {
    users: "5-50k",
    range: 66.6,
  },
  {
    users: "+50k",
    range: 99.9,
  },
];
