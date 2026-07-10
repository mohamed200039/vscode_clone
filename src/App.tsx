import OpenedFileTaps from "./components/OpenedFileTaps";
import RecursiveComponent from "./components/RecursiveComponent";
import { fileTree } from "./data";
import { Group, Panel, Separator } from "react-resizable-panels";

function App() {
  return (
    <div className="h-screen w-full overflow-hidden bg-linear-to-br from-gray-900 to-slate-800">
      <Group orientation="horizontal">
        <Panel defaultSize="20%" minSize="15%" maxSize="40%">
          <aside className="h-full overflow-y-auto bg-gray-50">
            <RecursiveComponent filetree={fileTree} />
          </aside>
        </Panel>

        <Separator className="w-0.75 bg-gray-200 hover:bg-blue-500 transition-colors duration-200 cursor-col-resize" />

        <Panel>
          <main className="h-full flex flex-col bg-white">
            <OpenedFileTaps />
          </main>
        </Panel>
      </Group>
    </div>
  );
}

export default App;
