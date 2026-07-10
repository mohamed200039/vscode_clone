import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setInClickedFile,
  setOpenedFiles,
} from "../../app/feuters/fileTreeSlice";
import type { RootState } from "../../app/store";

interface IProps {
  position: { x: number; y: number };
  setStateContext: (val: boolean) => void;
}

const DropMenu = ({ position: { x, y }, setStateContext }: IProps) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const { openedFiles, acTiveTap, clickedFile } = useSelector(
    (state: RootState) => state.fileTree,
  );
  const isActive = acTiveTap === clickedFile.id;
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && menuRef.current.contains(event.target as Node)) {
        return;
      }

      setStateContext(false);
    };

    window.addEventListener("click", handleClickOutside);
    return () => {
      window.removeEventListener("click", handleClickOutside);
    };
  }, [setStateContext]);
  const dispatch = useDispatch();
  return (
    <div
      ref={menuRef}
      className="w-fit flex flex-col px-4 py-2 bg-black text-left rounded-lg text-white gap-3 z-50 shadow-lg"
      style={{ position: "absolute", top: y, left: x }}
    >
      <span
        className="cursor-pointer hover:text-gray-300 py-1 px-2 rounded-lg border-b border-b-blue-100 hover:bg-[#111827]"
        onClick={() => {
          const filtersFiles = openedFiles.filter((f) => f.id !== acTiveTap);
          dispatch(setOpenedFiles(filtersFiles));

          setStateContext(false);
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
        }}
      >
        Close
      </span>
      <span
        onClick={() => {
          dispatch(setOpenedFiles([]));
          dispatch(
            setInClickedFile({ filename: "", fileContent: "", id: null }),
          );
          setStateContext(false);
        }}
        className="cursor-pointer hover:text-gray-300 p-2 rounded-lg border-b border-b-blue-100 hover:bg-[#111827]"
      >
        Close All
      </span>
    </div>
  );
};

export default DropMenu;
