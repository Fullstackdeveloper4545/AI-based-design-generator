// "use client";
// import { useCallback } from "react";
// import { Handle, Position } from "@xyflow/react";

// const handleStyle = { left: 10 };

// function ScreenNode({ data, isConnectable }: any) {
//   const onChange = useCallback((evt: any) => {
//     console.log(evt.target.value);
//   }, []);

//   return (
//     <div className="text-updater-node">
//       <Handle
//         type="target"
//         position={Position.Top}
//         isConnectable={isConnectable}
//         style={{ width: "40px", borderRadius: "5px" }}
//       />
//       <div>
//         <label htmlFor="text">Text:</label>
//         <input id="text" name="text" onChange={onChange} className="nodrag" />
//       </div>
//       <Handle
//         type="source"
//         position={Position.Bottom}
//         isConnectable={isConnectable}
//         style={{ width: "80px", borderRadius: "5px", }}
//       />
//     </div>
//   );
// }

// export default ScreenNode;
