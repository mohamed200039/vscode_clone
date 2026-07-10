import type { IFile } from "../interfaces";

export const areThereOrNot = (arr: IFile[], id: string) => {
  return arr.some((obj) => obj.id === id);
};
