import { create } from "zustand";
import { nanoid } from "nanoid";

export type Control = {
  id: string;
  type: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  rows?: number;
  options?: string[];
  children?: Control[];
  rowsCount ?: number;
  layout?: "single" | "double";
};

type Form = {
  name: string;
  controls: Control[];
};

type FormStore = {
  form: Form;
  selectedControlId?: string;
  addControl: (control: Partial<Control>) => void;
  selectControl: (id: string) => void;
  updateControl: (id: string, updates: Partial<Control>) => void;
  removeControl: (id: string) => void;
  reorderControls: (activeId: string, overId: string | null) => void;
};

// function findControlAndParent(controls: Control[], id: string, parent?: Control | null): [Control | null, Control | null] {
//   for (const c of controls) {
//     if (c.id === id) return [c, parent || null];
//     if (c.children) {
//       const found = findControlAndParent(c.children, id, c);
//       if (found[0]) return found;
//     }
//   }
//   return [null, null];
// }

function removeControlById(controls: Control[], id: string): Control[] {
  return controls.filter(c => c.id !== id).map(c => ({
    ...c,
    children: c.children ? removeControlById(c.children, id) : undefined,
  }));
}

function updateControlById(controls: Control[], id: string, updates: Partial<Control>): Control[] {
  return controls.map(c => {
    if (c.id === id) return { ...c, ...updates };
    if (c.children) return { ...c, children: updateControlById(c.children, id, updates) };
    return c;
  });
}

// A helper to reorder a flat or nested array of controls by ids
function reorder(controls: Control[], activeId: string, overId: string | null): Control[] {
  if (!overId) return controls;
  const indexActive = controls.findIndex(c => c.id === activeId);
  const indexOver = controls.findIndex(c => c.id === overId);
  if (indexActive === -1 || indexOver === -1) return controls;

  const newControls = [...controls];
  const [moved] = newControls.splice(indexActive, 1);
  newControls.splice(indexOver, 0, moved);
  return newControls;
}

export const useFormStore = create<FormStore>((set: (fn: (state: FormStore) => Partial<FormStore> | FormStore) => void) => ({
  form: {
    id:1,
    name: "Final Form",
    controls: [],
  },
  selectedControlId: undefined,
  addControl: (control: Partial<Control>) => {
    let newControl: Control = {
      id: nanoid(),
      type: control.type ?? "text", // Ensure 'type' always set, default to "text"
      label: "New Field",
      ...control,
    };

    // Add default children for table type
    if (newControl.type === "table") {
      newControl.children = [
        { id: nanoid(), type: "text", label: "Column 1" },
        { id: nanoid(), type: "text", label: "Column 2" },
      ];
      newControl.label = "Table";
    }

    // Add default children for section type
    if (newControl.type === "section") {
      newControl.children = [
        { id: nanoid(), type: "text", label: "Section Field" },
      ];
      newControl.label = "Section";
    }

    set((state: FormStore) => ({
      form: {
        ...state.form,
        controls: [...state.form.controls, newControl],
      },
      selectedControlId: newControl.id,
    }));
  },
  selectControl: (id: string) => set((state: FormStore) => ({
    ...state,
    selectedControlId: id,
  })),
  updateControl: (id: string, updates: Partial<Control>) => set((state: FormStore) => ({
    form: {
      ...state.form,
      controls: updateControlById(state.form.controls, id, updates),
    }
  })),
  removeControl: (id: string) => set((state: FormStore) => ({
    form: {
      ...state.form,
      controls: removeControlById(state.form.controls, id),
    },
    selectedControlId: undefined,
  })),
  reorderControls: (activeId: string, overId: string | null) => set((state: FormStore) => ({
    form: {
      ...state.form,
      controls: reorder(state.form.controls, activeId, overId),
    },
  })),
}));
