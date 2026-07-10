import IconImg from "./IconImg";
import FileIcon from "./SVG/File";

interface IProps {
  name: string;
  isFolder?: boolean;
  isOpen?: boolean;
}

// 1. خريطة الملفات الموحدة: تجمع الأيقونة ولغة التظليل (نصدرها لكي يقرأ منها ملف TextPlace)
export const fileExtensionsMap: Record<
  string,
  { icon: string; language: string }
> = {
  tsx: { icon: "/icons/react_ts.svg", language: "typescript" },
  jsx: { icon: "/icons/react.svg", language: "javascript" },
  js: { icon: "/icons/javascript.svg", language: "javascript" },
  ts: { icon: "/icons/typescript.svg", language: "typescript" },
  html: { icon: "/icons/html.svg", language: "xml" },
  css: { icon: "/icons/css.svg", language: "css" },
  json: { icon: "/icons/json.svg", language: "json" },
};

// 2. خريطة المجلدات الخاصة
const folderNamesMap: Record<string, string> = {
  node_modules: "/icons/folder-node",
  public: "/icons/folder-public",
  src: "/icons/folder-src",
};

const RenderFileIcon = ({ name, isFolder, isOpen }: IProps) => {
  const extrect = name.split(".").pop() || "";

  // إذا كان المطلوب مجلداً مخصصاً نعرفه في الخريطة
  if (
    isFolder &&
    Object.prototype.hasOwnProperty.call(folderNamesMap, extrect)
  ) {
    const folderPath = isOpen
      ? `${folderNamesMap[extrect]}-open.svg`
      : `${folderNamesMap[extrect]}.svg`;
    return <IconImg src={folderPath} />;
  }

  // إذا كان المطلوب ملفاً مخصصاً نعرفه في الخريطة
  if (
    !isFolder &&
    Object.prototype.hasOwnProperty.call(fileExtensionsMap, extrect)
  ) {
    return <IconImg src={fileExtensionsMap[extrect].icon} />;
  }

  // الحالات الافتراضية (Fallback) في حال لم نجد الاسم في الخرائط أعلاه
  if (isFolder) {
    return isOpen ? (
      <IconImg src="/icons/folder-default-open.svg" />
    ) : (
      <IconImg src="/icons/folder-default.svg" />
    );
  }

  return <FileIcon />;
};

export default RenderFileIcon;
