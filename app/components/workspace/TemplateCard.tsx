import Image from "next/image";
import { useProjectsStore } from "../../store/projectsStore";

export default function TemplateCard({
  icon,
  title,
  description,
  features,
  price,
  color,
  handleGenerateTemplate,
}: {
  icon: string;
  title: string;
  description: string[];
  features: number;
  price: string;
  color: string;
  handleGenerateTemplate: () => void;
}) {
  const { addProject } = useProjectsStore();
  const addTemplateToProject = () => {
    handleGenerateTemplate();
    addProject(title);
  };
  return (
    <div className="bg-white text-black shadow-lg border border-gray-200 flex flex-col w-100 h-100">
      <div className="w-full flex items-center justify-between px-4 pt-5 pb-1 mb-1">
        <div className="flex items-center space-x-3">
          <Image
            src={icon}
            alt={title}
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>
        <div>
          <button
            className={`bg-[${color}] text-white rounded-lg size-12 text-[40px] flex items-center justify-center`}
            style={{ backgroundColor: color }}
            onClick={addTemplateToProject}
          >
            +
          </button>
        </div>
      </div>
      <h2 className="p-2 text=[#4B4B4B] text-lg">
        <span className="leading-7">Build an app like </span>
        <span className=" font-semibold leading-10">{title}</span>
      </h2>

      {description?.map((desc: string) => {
        return (
          <p key={desc} className="text-sm text-gray-600 mb-1 px-4">
            {desc}
          </p>
        );
      })}

      <div className="w-full p-4 h-16 bg-[#D2D2D2] border-black border-1 mt-auto flex flex-row align-middle items-center justify-between text-sm font-medium">
        <div className="flex flex-col text-gray-700">
          <span>Features:</span>
          <span>{features}</span>
        </div>
        {/* <div className="flex flex-col text-gray-700">
          <span>Per platform:</span>
          <span>{price}</span>
        </div> */}
      </div>
    </div>
  );
}
