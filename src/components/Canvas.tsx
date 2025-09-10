import { useFormStore } from "../store/formStore";
import type { Control } from "../store/formStore";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function SortableItem({ c }: { c: Control }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: c.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    border: isDragging ? "2px solid blue" : undefined,
    backgroundColor: isDragging ? "lightblue" : "white",
    padding: "0.75rem",
    borderRadius: "0.5rem",
    cursor: "grab",
    marginBottom: "0.5rem",
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ControlPreview c={c} />
      {c.type === "section" && (
  <fieldset className="border rounded p-3 mt-2">
    <legend className="px-2 font-semibold">{c.label || "Untitled Section"}</legend>
    <div className={c.layout === "double" ? "grid grid-cols-2 gap-4" : "space-y-3"}>
      {(c.children || []).map((child) => (
        <SortableItem key={child.id} c={child} />
      ))}
    </div>
  </fieldset>
)}

     {c.type === "table" && c.children && (
  <table className="w-full border-collapse mt-2">
    <thead>
      <tr>
        {c.children.map((col) => (
          <th key={col.id} className="border px-2 py-1 text-left">{col.label}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {Array.from({ length: c.rowsCount || 1 }).map((_, r) => (
        <tr key={r}>
          {c.children?.map((col) => (
            <td key={col.id} className="border p-2">
              <ControlPreview c={col} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)}

    </div>
  );
}

function ControlPreview({ c }: { c: Control }) {
  switch (c.type) {
    case "text":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{c.label}</label>
          <input
            type="text"
            placeholder={c.placeholder}
            disabled
            className="w-full border rounded px-2 py-1 bg-gray-50"
          />
        </div>
      );
      case "date":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{c.label}</label>
          <input
            type="date"
            placeholder={c.placeholder}
            disabled
            className="w-full border rounded px-2 py-1 bg-gray-50"
          />
        </div>
      );
    case "textarea":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{c.label}</label>
          <textarea
            placeholder={c.placeholder}
            disabled
            rows={c.rows || 3}
            className="w-full border rounded px-2 py-1 bg-gray-50"
          />
        </div>
      );
    case "checkbox":
      return (
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" disabled /> {c.label}
        </label>
      );
    case "radio":
      return (
        <div>
          <div className="text-sm font-medium mb-1">{c.label}</div>
          {(c.options?.length ? c.options : ["Option 1", "Option 2"]).map((o, i) => (
            <label key={i} className="block text-sm">
              <input type="radio" disabled className="mr-2" />
              {o}
            </label>
          ))}
        </div>
      );
      
    case "select":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{c.label}</label>
          <select disabled className="w-full border rounded px-2 py-1 bg-gray-50">
            <option>Select…</option>
            {c.options?.map((o, i) => (
              <option key={i}>{o}</option>
            ))}
          </select>
        </div>
      );
    default:
      return <div>{c.label} ({c.type})</div>;
  }
}

export default function Canvas() {
  const form = useFormStore((s) => s.form);
  const selectControl = useFormStore((s) => s.selectControl);
  const selectedId = useFormStore((s) => s.selectedControlId);
  const reorderControls = useFormStore((s) => s.reorderControls);

  const sensors = useSensors(useSensor(PointerSensor));

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      reorderControls(active.id as string, over.id as string);
    }
  };

  if (form.controls.length === 0) {
    return (
      <div className="rounded-lg border-dashed border-2 border-slate-200 p-12 text-center text-slate-400">
        Empty canvas — add controls from the left
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <SortableContext items={form.controls.map((c) => c.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {form.controls.map((c) => (
            <div
              key={c.id}
              onClick={() => selectControl(c.id)}
              className={`p-3 rounded-lg border cursor-pointer bg-white ${
                selectedId === c.id ? "border-blue-500 bg-blue-50" : "border-slate-200"
              }`}
            >
              <SortableItem c={c} />
            </div>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
