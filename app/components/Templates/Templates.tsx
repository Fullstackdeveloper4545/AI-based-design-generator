import TemplateCard from "./TemplateCard";
import { templatesData } from "./templatesData";
import CustomCard from "./CustomCard";

export default function Templates() {
  return (
    <div className="flex-grow flex items-center justify-center flex-wrap mx-auto mt-5">
      <div
        className="bg-[#1A1A1A] flex flex-wrap gap-4 p-2 z-10 mx-auto w-full max-h-[75vh] overflow-y-auto"
        style={{
          scrollbarWidth: "none", // For Firefox
          msOverflowStyle: "none", // For Internet Explorer and Edge
          marginLeft: "115px", // Add negative left margin
        }}
      >
        <CustomCard template={templatesData[0]} />
        {templatesData.slice(1).map((template) => (
          <TemplateCard key={template._id} template={template} />
        ))}
      </div>
    </div>
  );
}
