import { IFeature } from "@/app/types/project";
import Image from "next/image";
import { useState } from "react";

interface CustomFeatureModalProps {
  backToFeaturesModal: () => void;
  closeFeaturesModal: () => void;
  feature: IFeature;
  AddCustomization: (arg: IFeature, note: string) => void;
}

const CustomFeatureModal = ({
  backToFeaturesModal,
  closeFeaturesModal,
  feature,
  AddCustomization,
}: CustomFeatureModalProps) => {
  const [note, setNote] = useState("");
  const [isNoteAdded, setIsNoteAdded] = useState(false); // Track if the note is added

  // Function to handle note changes
  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setNote(value);
    setIsNoteAdded(value.trim() !== ""); // Set to true if note is not empty
  };

  return (
    <div className="w-full h-full flex flex-col p-4 bg-[#2C2C2C] rounded-lg text-white shadow-lg">
      <div className="w-full flex justify-between items-center mb-4">
        <button
          onClick={backToFeaturesModal}
          className="border-2 border-gray-500 text-gray-300 px-2 py-1 rounded-md hover:bg-gray-700 transition"
        >
          {"< Back"}
        </button>
        <button
          onClick={closeFeaturesModal}
          className="text-[#7CD1F5] border-2 border-[#7CD1F5] rounded-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#7CD1F5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <div className="flex flex-col md:flex-row justify-evenly gap-6 mb-4 px-10">
        <div className="flex flex-col w-full md:w-2/3">
          <div className="mt-6 bg-[rgba(236,230,241,0.08)] text-[#7CD1F5] text-[18px] font-light py-2 px-4 rounded-[10px] w-max">
            {feature?.type}
          </div>
          <h2 className="px-4 text-2xl font-bold mb-2 mt-6">
            {feature?.title}
          </h2>
          <p className="text-white mb-8 px-4">{feature?.description}</p>
          <div className="rounded-md w-full">
            <textarea
              onChange={handleNoteChange}
              value={note}
              className="text-white bg-[rgba(236,230,241,0.08)] w-full h-36 p-4 max-h-40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#7CD1F5]"
              placeholder="Describe how you want this feature to work, the user experience, and any specific requirements."
            />
          </div>
        </div>
        <div className="flex justify-center items-center text-center mx-auto md:w-1/3">
          <Image
            className="ml-auto rounded-md"
            src={`/${feature?.image}`}
            alt="Example Product"
            width={200}
            height={300}
          />
        </div>
      </div>
      <div className="flex rounded-md justify-end items-baseline bg-[rgba(236,230,241,0.08)] mt-4 h-[200px]">
        <button
          onClick={() => AddCustomization(feature, note)}
          disabled={!isNoteAdded} // Disable button if note is empty
          className={`bg-[#7CD1F5] text-black px-4 py-2 rounded-lg w-[200px] hover:bg-[#67afcd] transition my-auto ${
            !isNoteAdded ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Select and continue
        </button>
      </div>
    </div>
  );
};

export default CustomFeatureModal;
