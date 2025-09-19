import { INode } from "@/app/types/project";
import _ from "lodash";

export const sanitizeImagePath = (path: string) => {
  let sanitizedPath = path.replace(/["']/g, "");
  sanitizedPath = sanitizedPath.replace(/^\/+|\/+$/g, "");

  return sanitizedPath;
};

const transparentNodeStyle = {
  background: "transparent !important",
  border: "none",
  padding: 0,
  width: "73.88px",
  // height: "149.13px",
};

export const mapNodesForRendering = (
  nodes: INode[],
  handleDeleteNode: (v: string) => void,
  AddCustomization: (v: string) => void
) => {
  return nodes.map((node) => {
    const sanitizedPath = sanitizeImagePath(node.data);
    return {
      id: node.id,
      position: node.position,
      data: {
        label: (
          <div
            className="relative"
            onDoubleClick={() => AddCustomization(sanitizedPath)}
          >
            <img src={`/${sanitizedPath}`} alt={`${node.id}`} />
            <button
              className="bg-gray-400 w-[10px] h-[10px] rounded-full absolute -top-[5px] text-[7px] flex justify-center items-center -right-[3%]"
              onClick={() => handleDeleteNode(node.id)}
            >
              x
            </button>
          </div>
        ),
      },
      style: transparentNodeStyle,
    };
  });
};



// export const mapNodesForSaving = (nodes: any) => {
//   const clonedNodes = _.cloneDeep(nodes);

//   return clonedNodes.map((node: any) => ({
//     id: node.id,
//     position: node.position,
//     data: sanitizeImagePath(node.data.label.props.src), 
//   }));
// };