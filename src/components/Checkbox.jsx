/**
 * Komponen Checkbox dengan label
 * @param {Object} props - Props komponen
 * @param {string} props.label - Label checkbox
 * @param {boolean} props.checked - Status checked
 * @param {Function} props.onChange - Handler perubahan nilai
 * @returns {JSX.Element} Komponen checkbox
 */
const Checkbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
      />
      <span className="ml-2 text-sm text-gray-600">{label}</span>
    </label>
  );
};

export default Checkbox;