import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import OpenedTap from "./OpenedTap";
import TextPlace from "./TextPlace";
import DropMenu from "./ui/DropMenu";
import { useState } from "react";

interface IProps {}

const OpenedFileTaps = ({}: IProps) => {
  const [stateContext, setStateContext] = useState<boolean>(false);
  const { openedFiles } = useSelector((state: RootState) => state.fileTree);
  const [postionMenu, setPostionMenu] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  return (
    <div className="flex flex-col h-full w-full bg-transparent">
      <div
        onContextMenu={(e) => {
          e.preventDefault();
          console.log("helo");
        }}
        className="flex items-center overflow-x-auto whitespace-nowrap bg-gray-50 border-b border-gray-200 scrollbar-none"
      >
        {openedFiles.map((file) => (
          <OpenedTap
            key={file.id}
            file={file}
            setStateContext={setStateContext}
            setPostionMenu={setPostionMenu}
          />
        ))}
      </div>

      <div className="flex-1 w-full overflow-auto">
        <TextPlace />
      </div>
      {stateContext && (
        <DropMenu setStateContext={setStateContext} position={postionMenu} />
      )}
    </div>
  );
};

export default OpenedFileTaps;
