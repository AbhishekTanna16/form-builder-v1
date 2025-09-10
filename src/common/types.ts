export type ControlType =
  | "text"
  | "textarea"
  | "checkbox"
  | "radio"
  | "select"
  | "date"
  | "section"
  | "table";

// New type for column definitions
export interface TableColumn {
  label: string;
  key: string;
}

export interface Control {
  id: string;
  type: ControlType;
  label: string;
  placeholder?: string;
  options?: string[];
  children?: Control[];
  required?: boolean;

  // text
  minLength?: number;
  maxLength?: number;
  pattern?: string;

  // textarea
  rows?: number;

  // date
  minDate?: string;
  maxDate?: string;
  step?: number;

  // table
  rowsCount?: number;

  // section
  layout?: "single" | "double"; // controls arrangement
}



export interface FormSchema {
  name: string;
  controls: Control[];
}
