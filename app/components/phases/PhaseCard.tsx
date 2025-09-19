import React from "react";

type PhaseCardProps = {
  title: string;
  description: string;
  estimateDuration?: string;
  estimateDeliveryDate?: string;
  options?: { label: string; description?: string }[];
  isSelected: boolean;
  onToggle: () => void;
};

const PhaseCard: React.FC<PhaseCardProps> = ({
  title,
  description,
  isSelected,
  onToggle,

  
}) => {
  return (
    <div
      className={`border ${
        isSelected ? "border-[#2f4a73]" : "border-gray-300"
      } rounded-xl bg-[#FFFFFF] shadow-md p-6 mb-6`}
    >
      <div className="flex items-start">
        <label className="relative flex items-center cursor-pointer mr-4">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggle}
            className="appearance-none w-6 h-6 border rounded border-gray-300 bg-gray-100 checked:bg-[#2f4a73] checked:border-[#2f4a73]"
          />
          <span
            className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${
              isSelected ? "text-white" : "text-black"
            }`}
          >
            {isSelected ? "✓" : ""}
          </span>
        </label>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-black">{title}</h3>
          <p className="text-sm text-gray-500 whitespace-pre-line">
            {description}
          </p>
        </div>

        {/* {estimateDuration && (
          <div className="text-center flex-1">
            <p className="text-sm text-gray-500">
              <strong className="text-black">Estimated Duration:</strong>{" "}
              {estimateDuration}
            </p>
          </div>
        )} */}

        {/* {estimateDeliveryDate && (
          <div className="text-right flex-1">
            <p className="text-sm text-gray-500">
              <strong className="text-black">Estimated Delivery Date:</strong>{" "}
              {estimateDeliveryDate}
            </p>
          </div>
        )} */}
      </div>

      {/* {isSelected && options && (
        <div className="mt-4 border-t border-gray-200 pt-4">
          <div className="flex justify-between flex-wrap gap-4">
            {options.map((option, index) => (
              <div key={index} className="flex items-start">
                <input
                  type="radio"
                  name={title}
                  className="form-radio w-4 h-4 text-blue-500 mt-1 mr-2"
                />
                <div>
                  <span className="text-black font-medium">{option.label}</span>
                  {option.description && (
                    <p className="text-gray-500 text-sm whitespace-pre-line">
                      {option.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
};

export default PhaseCard;
