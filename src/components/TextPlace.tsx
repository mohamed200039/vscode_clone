import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { fileExtensionsMap } from "./RenderFileIcon";

const TextPlace = () => {
  const { fileContent, filename } = useSelector(
    (state: RootState) => state.fileTree.clickedFile,
  );

  const transparentTheme = {
    ...atomOneDark,
    hljs: {
      ...atomOneDark.hljs,
      background: "transparent",
    },
  };

  if (!filename) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 bg-transparent select-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1}
          stroke="currentColor"
          className="w-16 h-16 mb-3 opacity-20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"
          />
        </svg>
        <p className="text-sm font-light opacity-60">
          No File is Active. Open a file from the sidebar.
        </p>
      </div>
    );
  }

  const ext = filename.split(".").pop() || "";
  const language = fileExtensionsMap[ext]?.language || "plaintext";

  return (
    <SyntaxHighlighter
      language={language}
      style={transparentTheme}
      showLineNumbers
      customStyle={{
        backgroundColor: "transparent",
        margin: 0,
        width: "100%",
        height: "100%",
        fontSize: "14px",
        padding: "1rem",
        overflow: "auto",
      }}
    >
      {String(fileContent)}
    </SyntaxHighlighter>
  );
};

export default TextPlace;
