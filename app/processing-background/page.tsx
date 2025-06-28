"use client"

import React, {Suspense} from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Mail } from 'lucide-react';


function Background() {
  const searchParams = useSearchParams();
  const router = useRouter();


  const module = searchParams.get('module');
  const type = searchParams.get('type');
  const email = searchParams.get('email');

  const handleGoBack = () => {
    if (type === "station") {
      router.push(`/modules/${module}`);
    } else {
      router.push(`/mocks`);
    }
  };

  return (
    <div className="bg-gray-50 font-sans flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          
          <ProcessingIcon />

          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Processing in the Background
          </h1>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Your assessment is taking longer than usual to complete. We've started processing it in the background so you don't have to wait.
          </p>
          
          <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 my-6 text-left">
            <h3 className="font-semibold text-gray-800 mb-3">We'll notify you by email</h3>
            {email ? (
              <div className="flex items-center bg-white p-3 rounded-md">
                <Mail />
                <span className="font-medium text-gray-700">{email}</span>
              </div>
            ) : (
              <p className="text-gray-600 text-sm text-center py-2">Loading notification details...</p>
            )}
            <p className="text-xs text-gray-500 mt-3 text-center">
              You should receive your notification within 5 minutes.
            </p>
          </div>
          
          <button
            onClick={handleGoBack}
            className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out"
          >
            {type === "station" ? "Go to Modules" : "Go to Mocks"}
          </button>
          
        </div>
      </div>
    </div>
  );
}

export default function Page() {
    return <Suspense fallback={<div>Loading component... Please wait.</div>}>
        <Background />
      </Suspense>
}

const ProcessingIcon = () => (
  <svg 
    className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-6" 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24"
  >
    <circle 
      className="opacity-25" 
      cx="12" 
      cy="12" 
      r="10" 
      stroke="currentColor" 
      strokeWidth="4"
    ></circle>
    <path 
      className="opacity-75" 
      fill="currentColor" 
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    ></path>
  </svg>
);


