import { useFormStore } from "../store/formStore";
import { SparklesIcon } from "@heroicons/react/24/outline";

const controlTypes = [
  { type: "text", label: "Text Field" },
  { type: "textarea", label: "Textarea" },
  { type: "checkbox", label: "Checkbox" },
  { type: "radio", label: "Radio Group" },
  { type: "select", label: "Dropdown" },
  { type: "date", label: "Date Picker" },
  { type: "section", label: "Section" },
  { type: "table", label: "Table" },
];

export default function Palette() {
  const addControl = useFormStore((s) => s.addControl);
  return (
    <div className="card space-y-2">
      <h3 className="text-sm font-medium">Add Controls</h3>
      <div className="grid gap-2">
        {controlTypes.map((c) => (
          <button
            key={c.type}
            onClick={() => addControl({ type: c.type })}
            className="w-full text-left btn btn-ghost"
          >
            <SparklesIcon className="h-4 w-4 mr-2 text-slate-400" />
            <span>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
