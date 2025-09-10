import { useFormStore } from "../store/formStore";

function findControl(controls: any[], id?: string): any {
  if (!id) return null;
  for (const c of controls) {
    if (c.id === id) return c;
    if (c.children) {
      const found = findControl(c.children, id);
      if (found) return found;
    }
  }
  return null;
}

export default function PropertiesPanel() {
  const form = useFormStore((s) => s.form);
  const selectedId = useFormStore((s) => s.selectedControlId);
  const updateControl = useFormStore((s) => s.updateControl);
  const removeControl = useFormStore((s) => s.removeControl);

  const control = findControl(form.controls, selectedId);

  if (!control) {
    return (
      <div className="p-4">
        <h3 className="text-sm font-medium">Properties</h3>
        <p className="text-sm text-slate-500 mt-2">Select a control to edit</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h3 className="text-sm font-medium">Properties</h3>
      <p className="text-xs text-slate-400">{control.type}</p>

      <div>
        <label className="block text-sm mb-1">Label</label>
        <input
          value={control.label}
          onChange={(e) => updateControl(control.id, { label: e.target.value })}
          className="w-full border rounded px-2 py-1"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Placeholder</label>
        <input
          value={control.placeholder || ""}
          onChange={(e) => updateControl(control.id, { placeholder: e.target.value })}
          className="w-full border rounded px-2 py-1"
        />
      </div>

      {control.type === "text" && (
        <>
            <div>
            <label className="block text-sm mb-1">Min Length</label>
            <input
                type="number"
                value={control.minLength || ""}
                onChange={(e) =>
                updateControl(control.id, {
                    minLength: e.target.value ? parseInt(e.target.value) : undefined,
                })
                }
                className="w-full border rounded px-2 py-1"
            />
            </div>

            <div>
            <label className="block text-sm mb-1">Max Length</label>
            <input
                type="number"
                value={control.maxLength || ""}
                onChange={(e) =>
                updateControl(control.id, {
                    maxLength: e.target.value ? parseInt(e.target.value) : undefined,
                })
                }
                className="w-full border rounded px-2 py-1"
            />
            </div>

            <div>
            <label className="block text-sm mb-1">Pattern (Regex)</label>
            <input
                type="text"
                value={control.pattern || ""}
                onChange={(e) =>
                updateControl(control.id, { pattern: e.target.value || undefined })
                }
                placeholder="e.g. ^[A-Za-z]+$"
                className="w-full border rounded px-2 py-1"
            />
            </div>
        </>
        )}


      {control.type === "textarea" && (
        <div>
          <label className="block text-sm mb-1">Rows</label>
          <input
            type="number"
            value={control.rows || 3}
            onChange={(e) => updateControl(control.id, { rows: parseInt(e.target.value) })}
            className="w-full border rounded px-2 py-1"
          />
        </div>
      )}

      {["radio", "select"].includes(control.type) && (
  <div>
    <label className="block text-sm font-medium mb-2">Options</label>
    <div className="space-y-2">
      {(control.options || []).map((opt: string, idx: number) => (
        <div key={idx} className="flex gap-2">
          <input
            type="text"
            value={opt}
            onChange={(e) => {
              const newOpts = [...(control.options || [])];
              newOpts[idx] = e.target.value;
              updateControl(control.id, { options: newOpts });
            }}
            className="flex-1 border rounded px-2 py-1"
          />
          <button
            type="button"
            onClick={() => {
              const newOpts = (control.options || []).filter((_:any, i:any) => i !== idx);
              updateControl(control.id, { options: newOpts });
            }}
            className="px-2 py-1 text-sm bg-red-500 text-white rounded"
          >
            ✕
          </button>
        </div>
      ))}
      <button
  type="button"
  onClick={() => {
    const existing = control.options && control.options.length > 0
      ? control.options
      : ["Option 1", "Option 2"]; // keep defaults if none exist yet

    updateControl(control.id, { options: [...existing, "New Option"] });
  }}
  className="px-2 py-1 text-sm bg-blue-500 text-white rounded"
>
  ➕ Add Option
</button>
    </div>
  </div>
     )}

     {control.type === "table" && (
  <div className="space-y-3">
    <div>
      <label className="block text-sm mb-1">Number of Rows</label>
      <input
        type="number"
        value={control.rowsCount || 1}
        min={1}
        onChange={(e) =>
          updateControl(control.id, { rowsCount: parseInt(e.target.value) })
        }
        className="w-full border rounded px-2 py-1"
      />
    </div>

    <div>
      <label className="block text-sm font-medium mb-2">Columns</label>
      <div className="space-y-2">
        {(control.children || []).map((col: any, idx: number) => (
          <div key={col.id} className="flex gap-2 items-center">
            <input
              type="text"
              value={col.label}
              onChange={(e) => {
                const newCols = [...(control.children || [])];
                newCols[idx] = { ...col, label: e.target.value };
                updateControl(control.id, { children: newCols });
              }}
              className="flex-1 border rounded px-2 py-1"
              placeholder="Column label"
            />
            <button
              type="button"
              onClick={() => {
                const newCols = (control.children || []).filter(
                  (_: any, i: number) => i !== idx
                );
                updateControl(control.id, { children: newCols });
              }}
              className="px-2 py-1 text-sm bg-red-500 text-white rounded"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => {
            const newCols = [
              ...(control.children || []),
              { id: crypto.randomUUID(), type: "text", label: "New Column" },
            ];
            updateControl(control.id, { children: newCols });
          }}
          className="px-2 py-1 text-sm bg-blue-500 text-white rounded"
        >
          ➕ Add Column
        </button>
      </div>
    </div>
  </div>
    )}
{["section"].includes(control.type) && (
<div>
  <label className="block text-sm font-medium mb-2">Child Controls</label>
  <div className="space-y-2">
    {(control.children || []).map((child:any, idx:any) => (
      <div
        key={child.id}
        className="flex items-center flex-row gap-2 border rounded px-2 py-2 bg-gray-50"
      >
        {/* Type Dropdown */}
        <select
          value={child.type}
          onChange={(e) => {
            const newChildren = [...(control.children || [])];
            newChildren[idx] = { ...child, type: e.target.value as any };
            updateControl(control.id, { children: newChildren });
          }}
          className="w-32 border rounded px-2 py-1 text-sm"
        >
          <option value="text">Text</option>
          <option value="textarea">Textarea</option>
          <option value="checkbox">Checkbox</option>
          <option value="radio">Radio</option>
          <option value="select">Dropdown</option>
          <option value="date">Date</option>
        </select>

        {/* Label Input */}
        <input
          type="text"
          value={child.label}
          onChange={(e) => {
            const newChildren = [...(control.children || [])];
            newChildren[idx] = { ...child, label: e.target.value };
            updateControl(control.id, { children: newChildren });
          }}
          className="flex-1 border rounded px-2 py-1 text-sm w-32"
          placeholder="Field Label"
        />

        {/* Delete Button */}
        <button
          type="button"
          onClick={() => {
            const newChildren = (control.children || []).filter((_:any, i:any) => i !== idx);
            updateControl(control.id, { children: newChildren });
          }}
          className="px-2 py-1 text-xs bg-red-500 text-white rounded"
        >
          ✕
        </button>
      </div>
    ))}

    {/* Add Field Button */}
    <button
      type="button"
      onClick={() => {
        const newChild = {
          id: crypto.randomUUID(),
          type: "text",
          label: "New Field",
        };
        updateControl(control.id, {
          children: [...(control.children || []), newChild],
        });
      }}
      className="px-2 py-1 text-sm bg-blue-500 text-white rounded"
    >
      ➕ Add Field
    </button>
  </div>
</div>
)}
<div className="flex items-center gap-2">
        <label className="inline-flex items-center">
          <input
            type="checkbox"
            checked={control.required || false}
            onChange={(e) => updateControl(control.id, { required: e.target.checked })}
            className="mr-2"
          />
          Required
        </label>
        <button
          onClick={() => removeControl(control.id)}
          className="ml-auto px-3 py-1 text-sm bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
