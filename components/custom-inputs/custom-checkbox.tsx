import { useState } from "react";

interface CustomCheckboxProp {
  label: string;
}
const CustomCheckbox = ({ label }: CustomCheckboxProp) => {
  const [checked, setChecked] = useState(false);

  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="w-3 h-3"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
};

export default CustomCheckbox;
