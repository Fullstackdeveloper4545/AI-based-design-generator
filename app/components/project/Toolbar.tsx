import {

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
    <>
      {" "}
      {tools.map((tool, index) => {
        return (
          <p
            key={index}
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
    </>
  );
}
