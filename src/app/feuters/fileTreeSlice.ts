import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IFile } from "../../interfaces";

interface IClickedFile {
  filename: string;
  fileContent: string | undefined;
  id: string | null;
}
interface IInitialState {
  openedFiles: IFile[] | [];
  clickedFile: IClickedFile;
  acTiveTap: null | string;
}
const initialState: IInitialState = {
  openedFiles: [],
  clickedFile: {
    filename: "",
    fileContent: "",
    id: null,
  },
  acTiveTap: null,
};

const fileTreeSlice = createSlice({
  name: "fileTree",
  initialState,
  reducers: {
    setOpenedFiles: (state, actions: PayloadAction<IFile[]>) => {
      state.openedFiles = actions.payload;
    },
    setInClickedFile: (state, actions: PayloadAction<IClickedFile>) => {
      state.clickedFile = actions.payload;
    },
    setActiveId: (state, actions: PayloadAction<null | string>) => {
      state.acTiveTap = actions.payload;
    },
  },
});
export const { setOpenedFiles, setInClickedFile, setActiveId } =
  fileTreeSlice.actions;
export default fileTreeSlice.reducer;
