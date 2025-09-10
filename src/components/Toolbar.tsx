import { useFormStore } from "../store/formStore";

export default function Toolbar({ onPreview }: { onPreview: () => void }) {
  const form = useFormStore((s) => s.form);

  const exportJson = () => {
    const json = JSON.stringify(form, null, 2);
    navigator.clipboard.writeText(json).then(() => {
      alert('Form JSON copied to clipboard');
    });
  };

  const importJson = async () => {
    const input = prompt("Paste JSON here:");
    if (!input) return;
    try {
      const parsed = JSON.parse(input);
      useFormStore.setState({ form: parsed });
      alert("Imported successfully");
    } catch (e) {
      alert("Invalid JSON");
    }
  };

  return (
    <div className="card flex flex-col gap-2">
      <button onClick={exportJson} className="btn btn-primary w-full">Export JSON</button>
      <button onClick={importJson} className="btn btn-ghost w-full">Import JSON</button>
      <button onClick={onPreview} className="btn w-full">Preview</button>
    </div>
  );
}
