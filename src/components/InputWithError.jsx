/**
 * Komponen Input dengan Error Message
 * @param {Object} props - Props komponen
 * @param {string} props.label - Label input
 * @param {string} props.type - Tipe input
 * @param {string} props.name - Nama input
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.value - Nilai input
 * @param {Function} props.onChange - Handler perubahan nilai
 * @param {Function} props.onBlur - Handler saat blur
 * @param {string} props.error - Pesan error
 * @param {boolean} props.touched - Status apakah field sudah disentuh
 * @returns {JSX.Element} Komponen input dengan error
 */
const InputWithError = ({ 
  label, 
  type, 
  name, 
  placeholder, 
  value, 
  onChange, 
  onBlur,
  error,
  touched 
}) => {
  const hasError = touched && error;
  
  const borderColor = hasError 
    ? 'border-red-500 focus:border-red-500' 
    : 'border-gray-200 focus:border-purple-500';

  return (
   <form>
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-600 text-sm mb-2">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full px-4 py-3 border ${borderColor} rounded-lg focus:outline-none transition-colors`}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? `${name}-error` : undefined}
      />
      {hasError && (
        <p 
          id={`${name}-error`}
          className="text-red-500 text-sm mt-1 flex items-center"
          role="alert"
        >
          <svg 
            className="w-4 h-4 mr-1" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" 
              clipRule="evenodd" 
            />
          </svg>
          {error}
        </p>
      )}
    </div>
    </form> 
  );
};

export default InputWithError;