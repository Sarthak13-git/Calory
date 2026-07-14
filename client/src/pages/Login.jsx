import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Input, PasswordInput, Checkbox, GradientButton } from '../components/ui';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // Validation / Loading States
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate API call for login
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to Onboarding
      navigate('/onboarding');
    }, 1500);
  };

  return (
    <Card>
      {/* Title Header */}
      <div className="flex flex-col gap-2.5 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
          Welcome Back 👋
        </h2>
        <p className="text-sm text-zinc-400 leading-normal">
          Continue your journey toward a healthier lifestyle.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5.5">
        {/* Email Field */}
        <Input
          label="Email address"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          error={errors.email}
          autoComplete="email"
          required
        />

        {/* Password Field */}
        <div className="flex flex-col gap-1">
          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            error={errors.password}
            autoComplete="current-password"
            required
          />
        </div>

        {/* Remember Me & Forgot Password Links */}
        <div className="flex items-center justify-between mt-1.5 text-xs select-none">
          <Checkbox
            label="Keep me signed in"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <Link
            to="/forgot-password"
            className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none focus:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Continue Button */}
        <GradientButton type="submit" loading={isLoading} className="mt-3">
          Sign In
        </GradientButton>
      </form>

      {/* Footer Signup Navigation Link */}
      <p className="text-sm text-zinc-400 text-center mt-8">
        Don&apos;t have an account?{' '}
        <Link
          to="/signup"
          className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none focus:underline"
        >
          Sign up
        </Link>
      </p>
    </Card>
  );
}
