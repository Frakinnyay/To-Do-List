type InputFieldProps = {
  label: string;
  type?: string;
  placeholder: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
export default function Inputfield({
  label,
  type = "text",
  placeholder,
  onChange,
}: InputFieldProps) {
  return (
    <div className="py-1 px-4">
      <label className="text-sm text-gray-600">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full p-3 border rounded-full outline-none text-gray-600"
      />
    </div>
  );
}
