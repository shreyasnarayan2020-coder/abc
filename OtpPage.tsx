import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface OtpPageProps {
  email: string;
  onBack: () => void;
}

export function OtpPage({ email, onBack }: OtpPageProps) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleVerify = () => {
    setError('');
    setSuccess(false);

    if (otp.length !== 6) {
      setError('Please enter a complete 6-digit OTP');
      return;
    }

    // Mock verification - in a real app, this would call an API
    if (otp === '123456') {
      setSuccess(true);
      setTimeout(() => {
        alert('Successfully verified! In a real app, you would be logged in now.');
      }, 500);
    } else {
      setError('Invalid OTP. Please try again. (Hint: use 123456 for demo)');
    }
  };

  const handleResend = () => {
    setError('');
    setSuccess(false);
    setOtp('');
    alert('OTP resent to ' + email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verify OTP</CardTitle>
          <CardDescription>
            We've sent a 6-digit code to <span className="font-medium">{email}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center space-y-4">
            <InputOTP
              maxLength={6}
              value={otp}
              onChange={(value) => {
                setOtp(value);
                setError('');
                setSuccess(false);
              }}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>

            <p className="text-sm text-gray-600">Enter the 6-digit code</p>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="bg-green-50 text-green-900 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription>OTP verified successfully!</AlertDescription>
            </Alert>
          )}

          <div className="space-y-3">
            <Button onClick={handleVerify} className="w-full" disabled={otp.length !== 6}>
              Verify OTP
            </Button>

            <div className="flex gap-2">
              <Button onClick={onBack} variant="outline" className="flex-1">
                Back
              </Button>
              <Button onClick={handleResend} variant="outline" className="flex-1">
                Resend OTP
              </Button>
            </div>
          </div>

          <p className="text-xs text-center text-gray-500">
            Demo: Use code <span className="font-medium">123456</span> to verify
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
