import { useState } from "react";
import Palette from "./components//Palette";
import Canvas from "./components/Canvas";
import PropertiesPanel from "./components/PropertiesPanel";
import { useFormStore } from "./store/formStore";
import Renderer from "./components/Renderer";
import Toolbar from "./components/Toolbar";

export default function App() {
  const [preview, setPreview] = useState(false);
  const form = useFormStore((s) => s.form);

  if (preview) {
    return (
      <div className="flex h-screen">
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            <Renderer form={form} />
          </div>
        </div>
        <div className="w-72 p-4 border-l bg-white/60">
          <button
            onClick={() => setPreview(false)}
            className="btn btn-ghost w-full"
          >
            ← Back to Builder
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <aside className="w-64 p-4 space-y-4">
        <div className="card">
          <h1 className="app-heading">Form Builder</h1>
        </div>
        <Palette />
        <Toolbar onPreview={() => setPreview(true)} />
      </aside>

      <main className="flex-1 p-6">
        <div className="card">
          <Canvas />
        </div>
      </main>

      <aside className="w-80 p-4 border-l bg-white/60">
        <PropertiesPanel />
      </aside>
    </div>
  );
}