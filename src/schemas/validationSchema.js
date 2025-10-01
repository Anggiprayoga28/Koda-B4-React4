import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  username: yup
    .string()
    .required('Username tidak boleh kosong')
    .min(3, 'Username minimal 3 karakter')
    .max(20, 'Username maksimal 20 karakter'),
  password: yup
    .string()
    .required('Password tidak boleh kosong')
    .min(6, 'Password minimal 6 karakter')
    .max(30, 'Password maksimal 30 karakter')
    .matches(/(?=.*[a-z])/, 'Password harus mengandung huruf kecil')
    .matches(/(?=.*[A-Z])/, 'Password harus mengandung huruf besar')
    .matches(/(?=.*\d)/, 'Password harus mengandung angka')
});
