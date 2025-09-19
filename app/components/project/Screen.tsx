import { useCallback } from "react";
import { Handle, Position } from "@xyflow/react";

const handleStyle = { left: 10 };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Screen({ data, isConnectable }: any) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = useCallback((evt: any) => {
    console.log(evt.target.value);
  }, []);

  return (
    <div className="relative bg-transparent">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
      />
      <img src={data.label} alt={data.label} />
      <button
        className="bg-gray-400 w-[10px] h-[10px] rounded-full absolute -top-[5px] text-[7px] flex justify-center items-center -right-[3%]"
        onClick={data.handleDeleteNode}
      >
        x
      </button>
      <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        style={handleStyle}
        isConnectable={isConnectable}
      />
    </div>
  );
}

export default Screen;
