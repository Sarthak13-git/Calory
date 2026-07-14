import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Card, OTPInput, GradientButton } from '../components/ui';

export default function VerifyOtp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Timer for Resend OTP
  const [timeLeft, setTimeLeft] = useState(59);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleResend = () => {
    if (!canResend) return;

    // Reset timer state
    setTimeLeft(59);
    setCanResend(false);
    setError('');
    setOtp('');
    console.log('OTP resent successfully.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length < 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    // Simulate verification
    setTimeout(() => {
      setIsLoading(false);
      // Simulating correct OTP and redirecting to root (which redirects to dashboard/login)
      console.log('OTP verified successfully!');
      alert('Authentication Successful! (UI Demonstration Only)');
      navigate('/onboarding');
    }, 1500);
  };

  return (
    <Card>
      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text-secondary hover:text-white transition-colors mb-6 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-md px-1.5 py-0.5"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back
      </button>

      {/* Header Info */}
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Enter security code
        </h2>
        <p className="text-xs sm:text-sm text-brand-text-secondary leading-relaxed">
          We sent a 6-digit confirmation passcode to your email. Please enter it below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* OTP digit inputs wrapper */}
        <OTPInput
          value={otp}
          onChange={(val) => {
            setOtp(val);
            if (error) setError('');
          }}
          error={error}
        />

        {/* Action Button */}
        <GradientButton type="submit" loading={isLoading} className="mt-2">
          Verify Code
        </GradientButton>
      </form>

      {/* Resend Code Section */}
      <div className="text-center mt-6 select-none">
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            className="text-xs sm:text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none focus:underline"
          >
            Resend security code
          </button>
        ) : (
          <p className="text-xs sm:text-sm text-brand-text-muted">
            Resend code in{' '}
            <span className="font-semibold text-brand-text-secondary">
              0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
            </span>
          </p>
        )}
      </div>
    </Card>
  );
}
