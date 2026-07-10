import { useState } from "react";
import type { IFile } from "../interfaces";

import RightArrowIcon from "./SVG/Right";
import BottomArrowIcon from "./SVG/Bottom";
import RenderFileIcon from "./RenderFileIcon";
import { useDispatch, useSelector } from "react-redux";
import { setInClickedFile, setOpenedFiles } from "../app/feuters/fileTreeSlice";
import type { RootState } from "../app/store";
import { areThereOrNot } from "../utils/functions";

interface IProps {
  filetree: IFile;
  level?: number;
}

const RecursiveComponent = ({ filetree, level = 0 }: IProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen((prev) => !prev);

  const { openedFiles, clickedFile } = useSelector(
    (state: RootState) => state.fileTree,
  );
  const dispatch = useDispatch();

  const isActive = clickedFile.id === filetree.id && !filetree.isFolder;

  return (
    <div className="w-full">
      <div
        className={`flex items-center w-full py-1 pr-4 space-x-2 cursor-pointer select-none transition-colors duration-150
          ${
            isActive
              ? "bg-gray-200 text-black font-semibold" // لون مميز للملف المفتوح
              : "text-gray-700 hover:bg-gray-200 hover:text-black"
          }`}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={() => {
          toggle();

          if (!filetree.isFolder) {
            dispatch(
              setInClickedFile({
                fileContent: filetree.content,
                filename: filetree.name,
                id: filetree.id,
              }),
            );

            const areThere = areThereOrNot(openedFiles, filetree.id);
            if (areThere) return;
            dispatch(setOpenedFiles([...openedFiles, filetree]));
          }
        }}
      >
        <span>
          {filetree.isFolder ? (
            <div className="flex items-center space-x-1">
              {isOpen ? <BottomArrowIcon /> : <RightArrowIcon />}
              <RenderFileIcon
                name={filetree.name}
                isOpen={isOpen}
                isFolder={filetree.isFolder}
              />
            </div>
          ) : (
            <div className="ml-5">
              {" "}
              <RenderFileIcon name={filetree.name} />
            </div>
          )}
        </span>
        <span className="truncate text-sm">{filetree.name}</span>
      </div>

      {isOpen && filetree.children && (
        <div className="w-full">
          {filetree.children.map((file, idx) => (
            <RecursiveComponent key={idx} filetree={file} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default RecursiveComponent;
