import { useState } from 'react';

/**
 * Custom hook untuk validasi form
 * @param {Object} initialValues - Nilai awal form
 * @param {Function} validate - Fungsi validasi
 * @returns {Object} State dan handler untuk validasi form
 */
export const useFormValidation = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: value
    }));

    if (touched[name]) {
      const validationErrors = validate({ ...values, [name]: value });
      setErrors(prev => ({
        ...prev,
        [name]: validationErrors[name] || ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const validationErrors = validate(values);
    setErrors(prev => ({
      ...prev,
      [name]: validationErrors[name] || ''
    }));
  };

  /**
   * Handler submit form
   * @param {Function} onSubmit - Callback function saat form valid
   * @returns {Function} Handler submit
   */
  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const allTouched = Object.keys(values).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    const hasErrors = Object.keys(validationErrors).some(
      key => validationErrors[key]
    );

    if (!hasErrors) {
      onSubmit(values);
    }

    setIsSubmitting(false);
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  };

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm
  };
};