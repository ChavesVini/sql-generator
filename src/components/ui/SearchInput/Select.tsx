import "./Select.css";

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function Select({ value, onChange }: SelectProps) {
  return (
    <div className="select-container">
      <select
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default Select;