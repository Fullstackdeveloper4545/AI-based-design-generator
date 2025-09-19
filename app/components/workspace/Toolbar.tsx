import {
  FaPlus,
  FaShapes,
  FaFont,
  FaImage,
  FaIcons,
  FaRegSquare,
  FaRegFile,
  FaClipboard,
  FaMagic,
} from "react-icons/fa";


export default function Toolbar() {
  const tools = [
    { name: "Screen", icon: <FaPlus />, color: "#309FCD", url: "/features" },
    { name: "Template", icon: <FaRegFile />, url: "/template" },
    { name: "Shape", icon: <FaShapes />, url: "/shape" },
    { name: "Text", icon: <FaFont />, url: "/text" },
    { name: "Image", icon: <FaImage />, url: "/image" },
    { name: "Icon", icon: <FaIcons />, url: "/icon" },
    { name: "Button", icon: <FaRegSquare />, url: "/button" },
    { name: "Form", icon: <FaClipboard />, url: "/form" },
    { name: "Brand", icon: <FaRegFile />, url: "/brand" },
    { name: "Magic", icon: <FaMagic />, color: "#7CD1F5", url: "/magic" },
  ];

  return (
    <div className="fixed right-3 bottom-14 h-4/5 w-12 bg-[#1B1B1B] flex flex-col items-center py-2 space-y-5">
      {tools.map((tool, index) => {
        return (
          <p
            key={index}
            // href={tool.url}
            className="flex flex-col items-center rounded-md space-y-1/2 cursor-pointer p-1 group "
          >
            <div className="text-gray-500 text-lg group-hover:scale-115 transition-transform w-[20px] h-[20px] ">
              {tool.icon}
            </div>
            <span className="text-[11px] text-gray-500 transition-colors">
              {tool.name}
            </span>
          </p>
        );
      })}
    </div>
  );
}
