import { IFeature } from "@/app/types/project";
import Image from "next/image";

interface FeatureCardProps {
  feature: IFeature;
  // onAdd: (arg: IFeature) => void;
  openCustomFeatureModal: () => void;
  setCustomFeature: React.Dispatch<React.SetStateAction<IFeature | undefined>>;
}

export default function FeatureCard({
  feature,
  // onAdd,
  openCustomFeatureModal,
  setCustomFeature,
}: FeatureCardProps) {
  return (
    <div className="bg-[#2C2C2C] text-white rounded-[35px] shadow-md p-6 w-full flex flex-col justify-between hover:shadow-inner	 hover:shadow-[#7CD1F5]">
      <div className="flex flex-row justify-between items-start gap-6">
        <div className="flex flex-col w-2/3">
          <div className="bg-[rgba(236,230,241,0.08)] text-[#7CD1F5] text-[18px] font-light py-2 px-4 rounded-[10px] w-max">
            {feature.type}
          </div>
          <h3 className="mt-6 text-[24px] font-light">{feature.title}</h3>
          <p className="mt-4 text-md font-light leading-[28px] text-[#ECE6F1] pr-2">
            {feature.description}
          </p>
        </div>

        <Image
          className="w-[200px]"
          src={`/${feature.image}`}
          alt="image"
          width={140}
          height={270}
          style={{ width: "35%" }}
        />
      </div>

      <div className="flex justify-between items-center border-t border-[#3C3C3C] pt-3 mt-4">
        <div className="text-[16px] flex flex-col gap-1">
          {/* <p>
            COST FROM: <span className="text-[#7CD1F5]">{feature.cost}</span>
          </p>
          <p>
            DURATION FROM:{" "}
            <span className="text-[#7CD1F5]">{feature.duration}</span>
          </p> */}
        </div>
        {/* <button
          onClick={() => onAdd(feature)}
          className="bg-[rgba(236,230,241,0.08)] text-[#7CD1F5] border-none py-2 px-6 rounded-[15px] w-[35%] h-[50px] flex justify-center items-center shadow-md hover:bg-[#7CD1F5] hover:text-black hover:font-bold"
        >
          +
        </button> */}
        <button
          onClick={() => {
            openCustomFeatureModal();
            setCustomFeature(feature);
          }}
          className="bg-[rgba(236,230,241,0.08)] text-[#7CD1F5] border-none py-2 px-6 rounded-[15px] w-[35%] h-[50px] flex justify-center items-center shadow-md hover:bg-[#7CD1F5] hover:text-black hover:font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}
