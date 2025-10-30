import { useState } from 'react';
import { SignInPage } from './components/SignInPage';
import { OtpPage } from './components/OtpPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'signin' | 'otp'>('signin');
  const [email, setEmail] = useState('');

  const handleSignInSuccess = (userEmail: string) => {
    setEmail(userEmail);
    setCurrentPage('otp');
  };

  const handleBackToSignIn = () => {
    setCurrentPage('signin');
  };

  return (
    <>
      {currentPage === 'signin' && (
        <SignInPage onSuccess={handleSignInSuccess} />
      )}
      {currentPage === 'otp' && (
        <OtpPage email={email} onBack={handleBackToSignIn} />
      )}
    </>
  );
}
