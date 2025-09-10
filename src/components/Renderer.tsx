
import type { Control } from "../common/types";

function renderControl(c: Control) {
  switch (c.type) {
    case "text":
  return (
    <label className="block mb-3">
      <div className="text-sm font-medium mb-1">{c.label}</div>
      <input
        name={c.id}
        type="text"
        placeholder={c.placeholder}
        required={c.required}
        minLength={c.minLength}
        maxLength={c.maxLength}
        pattern={c.pattern}
        className="w-full border rounded px-3 py-2"
      />
    </label>
  );

    case "textarea":
      return (
        <div>
          <label className="block text-sm font-medium mb-1">{c.label}</label>
          <textarea
            name={c.id}
            placeholder={c.placeholder}
            disabled
            rows={c.rows || 3}
            className="w-full border rounded px-2 py-1 bg-gray-50"
          />
        </div>

      );
    case "checkbox":
      return (
        <label className="inline-flex items-center gap-2 mb-3">
          <input type="checkbox" required={c.required} name={c.id} />
          <span>{c.label}</span>
        </label>
      );
    case "radio":
  return (
    <div className="mb-3">
      <div className="text-sm font-medium mb-2">{c.label}</div>
      {(c.options?.length ? c.options : ["Option 1", "Option 2"]).map((o, i) => (
        <label key={i} className="block text-sm">
          <input type="radio" name={c.id} value={o} required={c.required} className="mr-2" />
          {o}
        </label>
      ))}
    </div>
  );
    case "select":
      return (
        <label className="block mb-3">
          <div className="text-sm font-medium mb-1">{c.label}</div>
          <select name={c.id} className="w-full border rounded px-3 py-2" required={c.required}>
            <option value="">Select...</option>
            {(c.options || []).map((o, i) => <option key={i} value={o}>{o}</option>)}
          </select>
        </label>
      );
    case "date":
      return (
        <label className="block mb-3">
          <div className="text-sm font-medium mb-1">{c.label}</div>
          <input type="date" name={c.id} required={c.required} className="w-full border rounded px-3 py-2" />
        </label>
      );
   case "section":
  return (
    <fieldset className="border rounded p-4 mb-4">
      <legend className="px-2 font-semibold">{c.label}</legend>
      <div className={c.layout === "double" ? "grid grid-cols-2 gap-4" : "space-y-3"}>
        {(c.children || []).map((child) => (
          <div key={child.id}>{renderControl(child)}</div>
        ))}
      </div>
    </fieldset>
  );

    case "table":
  return (
    <div className="mb-4">
      <div className="text-sm font-medium mb-2">{c.label}</div>
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {(c.children || []).map((col) => (
              <th key={col.id} className="border px-2 py-1 text-left">{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: c.rowsCount || 1 }).map((_, r) => (
            <tr key={r}>
              {(c.children || []).map((col) => (
                <td key={col.id} className="border p-2">
                  {renderControl({ ...col, id: `${col.id}-r${r}` })}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

    default:
      return null;
  }
}

export default function Renderer({ form }: { form: any }) {
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  const formEl = e.target as HTMLFormElement;

  // 1. Collect form values
  const fd = new FormData(formEl);
  const obj: any = {};
  fd.forEach((v, k) => {
    if (obj[k]) {
      if (Array.isArray(obj[k])) obj[k].push(v);
      else obj[k] = [obj[k], v];
    } else obj[k] = v;
  });

  // 2. Serialize into JSON
  const json = JSON.stringify(obj, null, 2);

  // 3. Add or update hidden field with JSON
  let hiddenField = formEl.querySelector<HTMLInputElement>(
    "input[name='__formData']"
  );
  if (!hiddenField) {
    hiddenField = document.createElement("input");
    hiddenField.type = "hidden";
    hiddenField.name = "__formData";
    formEl.appendChild(hiddenField);
  }
  hiddenField.value = json;

  // 4. Log + alert
  console.log("Form submitted:", obj);
  console.log("Form HTML with data:", formEl.outerHTML);
  alert("✅ Form submitted — check console for values & HTML.");
};


  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg p-6 shadow-soft-2">
      <h2 className="text-xl font-semibold mb-4">{form.name}</h2>
      {(form.controls || []).map((c:any) => <div key={c.id}>{renderControl(c)}</div>)}
      <div className="mt-6">
        <button type="submit" className="btn btn-primary">Submit</button>
      </div>
    </form>
  );
}
