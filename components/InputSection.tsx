import React, { useState, useCallback } from 'react';
import { LoadingState } from '../types';

interface InputSectionProps {
  onDiscover: (domain: string) => void;
  loadingState: LoadingState;
}

export const InputSection: React.FC<InputSectionProps> = ({ onDiscover, loadingState }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onDiscover(inputValue);
    }
  }, [inputValue, onDiscover]);

  const isLoading = loadingState === LoadingState.LOADING;

  return (
    <section className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100 max-w-3xl mx-auto w-full transition-all duration-300 hover:shadow-lg">
      <form onSubmit={handleSubmit}>
        <label htmlFor="domain-input" className="block text-sm font-semibold text-gray-700 mb-2">
          Enter your domain, skill, or budget:
        </label>
        <input
          type="text"
          id="domain-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ex: Marketing, Python, $500/month, Cooking"
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all mb-4 text-lg"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className={`w-full py-3 px-6 rounded-lg text-white font-semibold text-lg transition-all duration-200 
            ${isLoading || !inputValue.trim() 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99] shadow-md hover:shadow-xl'
            } flex items-center justify-center`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Market Opportunities...
            </>
          ) : (
            'Discover AI Opportunities'
          )}
        </button>
      </form>
    </section>
  );
};