"use client";
const InputField = ({
  icon,
  label,
  placeholder,
  type = 'text',
  value,
  onChange
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  type: string;
  value: string;
  onChange(e: React.ChangeEvent<HTMLInputElement>): void
}) => (
  <div className="flex items-center border rounded-2xl px-4 py-3 gap-4 shadow-sm mb-4">
    <div className="text-gray-500 text-xl">{icon}</div>
    <div className="flex flex-col w-full">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        className="border-none outline-none text-sm bg-transparent"
        onChange={onChange}
      />
    </div>
  </div>
);

export default InputField