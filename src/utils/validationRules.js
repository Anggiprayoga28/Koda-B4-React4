/**
 * @param {Object} values - Nilai form yang akan divalidasi
 * @returns {Object} Object berisi error messages
 */
export const validateLoginForm = (values) => {
  const errors = {};

  if (!values.username) {
    errors.username = 'Username tidak boleh kosong';
  } else if (values.username.length < 3) {
    errors.username = 'Username minimal 3 karakter';
  } else if (values.username.length > 20) {
    errors.username = 'Username maksimal 20 karakter';
  }

  if (!values.password) {
    errors.password = 'Password tidak boleh kosong';
  } else if (values.password.length < 6) {
    errors.password = 'Password minimal 6 karakter';
  } else if (values.password.length > 30) {
    errors.password = 'Password harus mengandung huruf kecil';
  } else if (!/(?=.*[A-Z])/.test(values.password)) {
    errors.password = 'Password harus mengandung huruf besar';
  } else if (!/(?=.*\d)/.test(values.password)) {
    errors.password = 'Password harus mengandung angka';
  }

  return errors;
};

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};