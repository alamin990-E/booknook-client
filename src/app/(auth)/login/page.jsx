
import LoadingSpinner from '@/components/Loading';
import LoginForm from '@/components/LoginForm';
import React, { Suspense } from 'react';

export const metadata = {
  title: "BookNook | Login",
};

const LoginPage = () => {

  
  return (
    <div>
      <Suspense fallback={<LoadingSpinner></LoadingSpinner>}>
        <LoginForm></LoginForm>
      </Suspense>
    </div>
  );
};

export default LoginPage;