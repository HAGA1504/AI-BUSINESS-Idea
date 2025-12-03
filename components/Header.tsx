import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm py-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-center text-blue-600 tracking-tight">
          AI Business Idea & Market Intelligence Agent
        </h1>
        <p className="text-center text-gray-500 mt-2 text-sm sm:text-base">
          Powered by Google Gemini 2.5 Flash
        </p>
      </div>
    </header>
  );
};