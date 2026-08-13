import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../comoonents/ui/Button';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-rose-50 dark:bg-rose-950/50 text-rose-500 rounded-full flex items-center justify-center mb-6">
        <FaExclamationTriangle size={36} />
      </div>
      <h1 className="text-6xl font-black text-slate-900 dark:text-white mb-2">404</h1>
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3">
        Page Not Found
      </h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md text-sm">
        Sorry, the page you are looking for doesn't exist or has been moved. Let's get you back on track!
      </p>
      <Button icon={FaHome} onClick={() => navigate('/')}>
        Back to Home
      </Button>
    </div>
  );
}

export default NotFoundPage;