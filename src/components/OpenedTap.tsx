import { useDispatch, useSelector } from "react-redux";
import RenderFileIcon from "./RenderFileIcon";
import {
  setActiveId,
  setInClickedFile,
  setOpenedFiles,
} from "../app/feuters/fileTreeSlice";
import type { IFile } from "../interfaces";
import type { AppDispatch, RootState } from "../app/store";

interface IProps {
  file: IFile;
  setPostionMenu: (val: { x: number; y: number }) => void;
  setStateContext: React.Dispatch<React.SetStateAction<boolean>>;
}

const OpenedTap = ({ file, setPostionMenu, setStateContext }: IProps) => {
  const { id, name, content } = file;
  const dispatch = useDispatch<AppDispatch>();

  const { openedFiles, clickedFile } = useSelector(
    (state: RootState) => state.fileTree,
  );

  const isActive = clickedFile.id === id;

  const onRemove = () => {
    const filtersFiles = openedFiles.filter((f) => f.id !== id);
    dispatch(setOpenedFiles(filtersFiles));

    if (filtersFiles.length === 0) {
      dispatch(
        setInClickedFile({
          fileContent: "",
          filename: "",
          id: "",
        }),
      );
      return;
    }

    if (isActive) {
      const finalFile = filtersFiles[filtersFiles.length - 1];
      dispatch(
        setInClickedFile({
          fileContent: finalFile.content,
          filename: finalFile.name,
          id: finalFile.id,
        }),
      );
    }
  };

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        setPostionMenu({ x: e.pageX, y: e.pageY });
        dispatch(setActiveId(file.id));
        setStateContext(true);
      }}
      className={`flex items-center justify-between p-2 space-x-4 cursor-pointer min-w-fit border-x border-b border-t-2 select-none transition-colors duration-150
        ${
          isActive
            ? "bg-white border-t-blue-500 border-x-gray-200 border-b-transparent text-black"
            : "bg-gray-100 border-t-transparent border-x-transparent border-b-gray-200 text-gray-400 hover:bg-gray-200 hover:text-black"
        }`}
      onClick={() => {
        dispatch(
          setInClickedFile({ fileContent: content, filename: name, id }),
        );
      }}
    >
      {/* قسم الأيقونة والاسم */}
      <div className="flex items-center space-x-2 flex-1">
        <RenderFileIcon name={name} />
        <span className="text-sm font-medium">{name}</span>
      </div>

      {/* زر الإغلاق X */}
      <span
        className="flex items-center justify-center w-5 h-5 rounded-md transition-colors duration-150"
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-3.5 h-3.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </span>
    </div>
  );
};

export default OpenedTap;
