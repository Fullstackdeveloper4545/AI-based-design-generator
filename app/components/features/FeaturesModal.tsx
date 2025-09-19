import React, { useState, useEffect } from "react";
import FeatureCard from "./FeatureCard";
import Sidebar from "./Sidebar";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useQuery } from "@tanstack/react-query";
import { IFeature } from "@/app/types/project";
import CustomFeatureModal from "./CustomFeatureModal";
import Fuse from "fuse.js";

const fetchFeatures = async (): Promise<IFeature[]> => {
  const response = await fetch(`${BASE_URL}/features`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

interface FeatureModalProps {
  closeFeaturesModal: () => void;
  AddCustomization: (arg: IFeature, note: string) => void;
}

const FeatureModal: React.FC<FeatureModalProps> = ({
  closeFeaturesModal,
  AddCustomization,
}) => {
  const {
    data: featuresData,
    error,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: ["features"],
    queryFn: fetchFeatures,
  });

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [featureTypes, setFeatureTypes] = useState<string[]>([]);
  const [showModal, setShowModal] = useState<
    "FeatureModal" | "CustomFeatureModal"
  >("FeatureModal");
  const [customFeature, setCustomFeature] = useState<IFeature>();
  const [isBackgroundDisabled, setIsBackgroundDisabled] = useState(true);

  const openCustomFeatureModal = () => {
    setShowModal("CustomFeatureModal");
  };

  const backToFeaturesModal = () => {
    setShowModal("FeatureModal");
  };

  useEffect(() => {
    if (featuresData) {
      const types = Array.from(
        new Set(featuresData.map((feature) => feature.type))
      );
      setFeatureTypes(types);
      const options = {
        includeScore: true,
        keys: ["title", "description", "type"],
      };
      const fuseInstance = new Fuse(featuresData, options);
      setFuse(fuseInstance);
    }
  }, [featuresData]);

  const [filteredFeatures, setFilteredFeatures] = useState<
    IFeature[] | undefined
  >([]);

  const handleFeatureSelect = (type: string) => {
    setSelectedType(type);
    const filtered = type
      ? featuresData?.filter((feature) => feature.type === type)
      : featuresData;
    setFilteredFeatures(filtered);
  };

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [fuse, setFuse] = useState<Fuse<IFeature> | null>(null);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (fuse) {
      const result = fuse.search(query);
      const filteredFeatures = result.map((item) => item.item);
      setFilteredFeatures(filteredFeatures);
    }
  };

  useEffect(() => {
    if (featuresData && !searchQuery) {
      const filtered = selectedType
        ? featuresData.filter((feature) => feature.type === selectedType)
        : featuresData;
      setFilteredFeatures(filtered);
    }
  }, [featuresData, selectedType, searchQuery]);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;

  return (
    <>
      {showModal === "CustomFeatureModal" && customFeature && (
        <div className="w-[60%] h-[600px] mx-auto my-auto fixed inset-0 flex items-center justify-center bg-[#2C2C2C] bg-opacity-50 z-50 border-2 border-[#7CD1F5] rounded-lg">
          <CustomFeatureModal
            feature={customFeature}
            closeFeaturesModal={closeFeaturesModal}
            backToFeaturesModal={backToFeaturesModal}
            AddCustomization={AddCustomization}
          />
        </div>
      )}

      {showModal === "FeatureModal" && isSuccess && (
        <div className="w-[90%] h-[80vh] mx-h-[1000px] mx-auto my-auto fixed inset-0 flex items-center justify-center bg-[#2C2C2C] bg-opacity-50 z-50 border-2 border-[#7CD1F5] rounded-lg">
          <div className="bg-[#1B1B1B] text-white w-full h-full max-h-full rounded-lg overflow-hidden flex">
            <Sidebar
              featureTypes={featureTypes}
              onSelectType={handleFeatureSelect}
              closeFeaturesModal={closeFeaturesModal}
            />
            <div className="flex-1 p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-[#7CD1F5] scrollbar-track-[#323232]">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold mb-4">
                  Select Features To Add
                </h2>
                <div className="flex justify-between items-start gap-2 ">
                  <button className="text-[#7CD1F5] border-2 border-[#7CD1F5] rounded-lg p-2">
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
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </button>
                  <input
                    type="text"
                    placeholder="Search features..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    className=" p-2 bg-[#2C2C2C] text-white border border-[#7CD1F5] rounded"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                {filteredFeatures?.map((feature) => (
                  <FeatureCard
                    key={feature._id}
                    feature={feature}
                    openCustomFeatureModal={openCustomFeatureModal}
                    setCustomFeature={setCustomFeature}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {isBackgroundDisabled && (
        <div
          className="fixed inset-0 z-40"
          style={{ pointerEvents: "all", backgroundColor: "rgba(0, 0, 0, 0)" }}
        ></div>
      )}
    </>
  );
};

export default FeatureModal;
