/**
 * Komponen Input Field
 * @param {Object} props - Props komponen
 * @param {string} props.label - Label input
 * @param {string} props.type - Tipe input
 * @param {string} props.name - Nama input
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.value - Nilai input
 * @param {Function} props.onChange - Handler perubahan nilai
 * @returns {JSX.Element} Komponen input
 */
const Input = ({ label, type, name, placeholder, value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-600 text-sm mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors"
      />
    </div>
  );
};

export default Input;