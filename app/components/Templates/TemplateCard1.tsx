import Image from "next/image";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useMutation } from "@tanstack/react-query";
import { ITemplate } from "@/app/types/project";
import { useUserStore } from "../../store/userStore";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateProject } from "@/app/types/project";

const postProject = async (projectData: CreateProject) => {
  const response = await fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(projectData),
  });
  if (!response.ok) {
    console.log(response);
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export default function TemplateCard({ template }: { template: ITemplate }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { user } = useUserStore();
  const mutation = useMutation({
    mutationFn: postProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  const handleChooseTemplate = async () => {
    const projectName = `Project ${Math.floor(Math.random() * 10000)}`;

    const projectData: CreateProject = {
      name: projectName,
      baseTemplate: template._id,
      userId: user?.id,
      stage: 0,
      lastEdit: new Date().toISOString(),
      nodes: template.nodes,
      edges: template.edges,
    };
    try {
      const newProject = await mutation.mutateAsync(projectData);
      console.log("Project created successfully:", newProject);
      router.push(`/projects/${newProject._id}`);
    } catch (error) {
      console.error("Error creating project:", error);
    }
  };

  return (
    <div className=" relative bg-white text-black shadow-lg border border-gray-200 flex flex-col w-100 h-100">
      <div className="w-full flex items-center justify-between px-4 pt-5 pb-1 mb-1">
        <div className="flex items-center space-x-3">
          <Image
            src={template.icon}
            alt={template.title}
            width={40}
            height={40}
            className=""
          />
        </div>
        <div>
          <button
            className={`bg-[${template.color}] text-white rounded-lg size-12 text-[40px] flex items-center justify-center`}
            style={{ backgroundColor: template.color }}
            onClick={handleChooseTemplate}
          >
            +
          </button>
        </div>
      </div>
      <h2 className="p-2 text=[#4B4B4B] text-lg font-bold">
        <span className="leading-7">Build</span>
        <span className=" font-semibold leading-10">{template.title}</span>
      </h2>

      {template.descriptions?.map((desc: string) => {
        return (
          <p key={desc} className="text-sm text-gray-600 mb-1 px-4">
            {desc}
          </p>
        );
      })}

      <div className="w-full p-4 h-16 bg-[#D2D2D2] border-black border-1 mt-auto flex flex-row align-middle items-center justify-between text-sm font-medium">
        <div className="flex flex-col text-gray-700">
          <span>Features:</span>
          <span>{template.features}</span>
        </div>
        {/* <div className="flex flex-col text-gray-700">
					<span>Per platform:</span>
					<span>{template.price}</span>
				</div> */}
      </div>
      {mutation.isSuccess && <Loader />}
    </div>
  );
}

function Loader() {
  return (
    <div className="w-full h-full absolute flex justify-center items-center">
      <div
        className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </div>
  );
}
