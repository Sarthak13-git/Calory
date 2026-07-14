import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, Input, PasswordInput, Checkbox, GradientButton } from '../components/ui';

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Validation / Loading States
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!fullName.trim()) {
      tempErrors.fullName = 'Full name is required';
    }
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 8) {
      tempErrors.password = 'Password must be at least 8 characters';
    }
    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }
    if (!acceptTerms) {
      tempErrors.acceptTerms = 'You must accept the terms & conditions';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate API registration call
    setTimeout(() => {
      setIsLoading(false);
      // Proceed to Verify OTP page
      navigate('/verify-otp');
    }, 1500);
  };

  return (
    <Card>
      {/* Title Header */}
      <div className="flex flex-col gap-2.5 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white font-sans">
          Create an account
        </h2>
        <p className="text-sm text-zinc-400 leading-normal">
          Let&apos;s get you started with tracking your goals.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Full Name */}
        <Input
          label="Full name"
          type="text"
          placeholder="John Doe"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
          }}
          error={errors.fullName}
          autoComplete="name"
          required
        />

        {/* Email */}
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

        {/* Passwords */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            error={errors.password}
            autoComplete="new-password"
            required
          />
          <PasswordInput
            label="Confirm password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: '' }));
            }}
            error={errors.confirmPassword}
            autoComplete="new-password"
            required
          />
        </div>

        {/* Accept Terms Checkbox */}
        <div className="mt-1">
          <Checkbox
            label="I accept the terms and privacy policy"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            error={errors.acceptTerms}
          />
        </div>

        {/* Submit */}
        <GradientButton type="submit" loading={isLoading} className="mt-3">
          Create Account
        </GradientButton>
      </form>

      {/* Footer Link */}
      <p className="text-sm text-zinc-400 text-center mt-8">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none focus:underline"
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
