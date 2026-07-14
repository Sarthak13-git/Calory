import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, Input, GradientButton } from '../components/ui';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError('Email is required');
      return;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    // Simulate reset request
    setTimeout(() => {
      setIsLoading(false);
      console.log('Password reset code sent to: ', email);
      // Navigate to OTP page so they can input the reset verification code
      navigate('/verify-otp');
    }, 1500);
  };

  return (
    <Card>
      {/* Back button */}
      <Link
        to="/login"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text-secondary hover:text-white transition-colors mb-6 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-md px-1.5 py-0.5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Sign in
      </Link>

      {/* Header Copy */}
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Reset password
        </h2>
        <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
          Provide your email address and we will email you a security passcode to verify your identity.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Email input field */}
        <Input
          label="Email address"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          error={error}
          autoComplete="email"
          required
        />

        {/* Submit action */}
        <GradientButton type="submit" loading={isLoading} className="mt-1">
          Send Verification Code
        </GradientButton>
      </form>
    </Card>
  );
}
