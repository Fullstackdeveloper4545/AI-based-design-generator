import React from "react";
import Image from "next/image";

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
  image,
}) => {

  return (
    <div className="bg-[#FFFFFF] rounded-lg p-6 shadow-md space-y-6 relative w-full">
      <div className="flex items-center space-x-4">
        {image && (
          <div className="flex-shrink-0">
            <Image src={image} alt="Icon" width={186} height={35} />
          </div>
        )}
        <button className="bg-[#2f4a73] text-[#ECE6F1] px-4 py-2 rounded-sm ">
          Studio One+
        </button>
      </div>
      <div className="absolute z-10 -top-1 right-5 flex items-start gap-3">
        <span className="text-[#2f4a73]">worth $ 863.47/month</span>
        <button className="bg-[#2f4a73] text-[#ECE6F1] px-8 py-0 rounded-lg  text-[30px]">
          +
        </button>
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
    </div>
  );
};

export default StudioOnePlanCard;
