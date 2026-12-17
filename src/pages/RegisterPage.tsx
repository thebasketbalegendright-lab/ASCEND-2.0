import React from 'react';
import { AuthForm } from '../components/forms/AuthForm';

interface RegisterPageProps {
  setActiveTab: (tab: any) => void;
}

export default function RegisterPage({ setActiveTab }: RegisterPageProps) {
  return (
    <div className="pt-24 pb-12 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] bg-neutral-950 px-4">
      <div className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Create Your Account
          </h1>
          <p className="text-neutral-400 mt-2">
            Join the network and start your journey
          </p>
        </div>

        {/* Reusing your existing AuthForm component configured for registration */}
        <AuthForm />
        
        <div className="text-center mt-6">
          <button 
            onClick={() => setActiveTab('home')}
            className="text-sm text-amber-500 hover:text-amber-400 transition-colors underline bg-transparent border-none cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}