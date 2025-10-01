import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../schemas/validationSchema';
import InputWithError from './InputWithError';
import Checkbox from './Checkbox';

const LoginForm = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: 'onBlur',
    defaultValues: {
      username: '',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    console.log('Form submitted:', { ...data, rememberMe });
    setSuccessMessage(`Login berhasil! Selamat datang ${data.username}`);
    
    setTimeout(() => {
      reset();
      setSuccessMessage('');
      setRememberMe(false);
    }, 2000);
  };

  return (
    <div className="w-full max-w-md p-12 flex flex-col justify-center">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Login</h2>
        <p className="text-gray-500 text-sm">
          Welcome back! Please login to your account.
        </p>
      </div>

      <div>
        <InputWithError
          label="User Name"
          type="text"
          name="username"
          placeholder="username@gmail.com"
          register={register}
          error={errors.username}
        />

        <InputWithError
          label="Password"
          type="password"
          name="password"
          placeholder="••••••••"
          register={register}
          error={errors.password}
        />

        <div className="flex items-center justify-between mb-6">
          <Checkbox
            label="Remember Me"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <button 
            type="button"
            onClick={() => alert('Forgot Password feature coming soon!')}
            className="text-sm text-purple-600 hover:text-purple-700"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          onClick={handleSubmit(onSubmit)}
          className="w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-colors shadow-lg shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Loading...' : 'Login'}
        </button>
      </div>

      {successMessage && (
        <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg text-center">
          {successMessage}
        </div>
      )}

      <p className="text-center text-gray-600 text-sm mt-6">
        New User?{' '}
        <button 
          type="button"
          onClick={() => alert('Signup feature coming soon!')}
          className="text-purple-600 font-semibold hover:text-purple-700"
        >
          Signup
        </button>
      </p>
    </div>
  );
};

export default LoginForm;