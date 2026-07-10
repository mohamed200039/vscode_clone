import type { IFile } from "../interfaces";
import { v4 as uuid } from "uuid";

export const fileTree: IFile = {
  id: uuid(),
  name: "Vs code clone",
  isFolder: true,
  children: [
    {
      id: uuid(),
      name: "src",
      isFolder: true,
      children: [
        { id: uuid(), name: "components", isFolder: true },
        {
          id: uuid(),
          name: "default",
          isFolder: false,
          content:
            "// ملف افتراضي بدون امتداد محدد\nconsole.log('Default file loaded');",
        },
      ],
    },
    {
      id: uuid(),
      name: "node_modules",
      isFolder: true,
      children: [
        {
          id: uuid(),
          name: ".vite",
          isFolder: true,
          children: [
            {
              id: uuid(),
              name: "deps",
              isFolder: true,
              children: [
                {
                  id: uuid(),
                  name: "react.js",
                  isFolder: false,
                  content:
                    "// Mock compiled React library\nexport default function React() {\n  return { createElement: () => {} };\n}",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: uuid(),
      name: "index.html",
      isFolder: false,
      content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>VS Code Clone</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
    },
    {
      id: uuid(),
      name: "NavBar.tsx",
      isFolder: false,
      content: `import React from 'react';

interface NavBarProps {
  title?: string;
}

export const NavBar: React.FC<NavBarProps> = ({ title = "VS Code" }) => {
  return (
    <nav className="navbar">
      <h1>{title}</h1>
    </nav>
  );
};`,
    },
    {
      id: uuid(),
      name: "Button.jsx",
      isFolder: false,
      content: `import React from 'react';

export const Button = ({ label, onClick }) => {
  return (
    <button className="btn" onClick={onClick}>
      {label}
    </button>
  );
};`,
    },
  ],
};
