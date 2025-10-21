'use client'; 

import { useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation'; // For reading query parameters
import Link from 'next/link';                     // For client-side navigation

// Assuming these path aliases are configured correctly in your project
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function OrderSuccess() {
  // Use Next.js hook to read URL search parameters
  const searchParams = useSearchParams();

  // Retrieve 'orderId' directly from the search params. Efficient way to get data.
  const orderId = searchParams.get('orderId');
  const [copied, setCopied] = useState<boolean>(false);

  const copyId = useCallback(async () => {
    if (!orderId || typeof navigator.clipboard === 'undefined') {
      console.warn('Cannot copy: Order ID missing or Clipboard API unavailable.');
      // If we cannot use clipboard, fall back to simple prompt for manual copy (best non-alert UX).
      if (orderId) {
        prompt("The automatic copy feature failed. Please copy the Order ID manually:", orderId);
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      // Reset 'Copied!' state after 1.2 seconds
      setTimeout(() => setCopied(false), 1200);
    } catch (error) {
      console.error('Failed to copy text: ', error);
      // Fallback in case writeText fails unexpectedly
      prompt("Failed to copy. Please copy the Order ID manually:", orderId);
    }
  }, [orderId]); // Dependency array ensures the function is stable unless orderId changes.

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Main Success Card: Enhanced shadow and gradient border */}
        <div className="w-full max-w-xl bg-white shadow-2xl rounded-2xl p-8 sm:p-12 text-center border border-transparent transition-all duration-500 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-70 hover:shadow-indigo-300/50" style={{ 
            border: '2px solid transparent',
            backgroundImage: 'linear-gradient(to bottom right, #ffffff, #f7f7f9)',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          }}
        >
          {/* Success Icon */}
          <div className="mx-auto w-24 h-24 flex items-center justify-center rounded-full bg-indigo-100 mb-6 shadow-lg">
            <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Order Complete!
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Your purchase was successful. We have sent a confirmation and tracking information to your email.
          </p>

          {/* Order ID Display with visual flair */}
          {orderId && (
            <div className="flex flex-col items-center justify-center mb-10 p-5 bg-white rounded-xl shadow-inner border border-indigo-200/50">
              <span className="text-base font-semibold text-indigo-700 mb-2">
                Transaction Reference ID:
              </span>
              <div className="inline-flex items-center bg-gray-50 shadow-md rounded-full pr-1 overflow-hidden transition-all duration-300 hover:shadow-lg">
                <span className="text-base sm:text-xl font-mono text-gray-800 px-4 py-2 select-all tracking-wider">
                  {orderId}
                </span>
                <button 
                  onClick={copyId} 
                  className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                    ${copied 
                      ? 'bg-green-500 text-white shadow-xl hover:bg-green-600' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
                    }`
                  }
                  aria-label={copied ? 'Order ID Copied to clipboard' : 'Copy Order ID'}
                >
                  {copied ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m-3 6l-3-3m0 0l-3 3m3-3v12"></path></svg>
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/shop" 
              className="w-full sm:w-auto px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-sm"
            >
              Continue Shopping
            </Link>
            <Link 
              href="/" 
              className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:bg-indigo-700 transition-colors duration-200 transform hover:scale-[1.02]"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
