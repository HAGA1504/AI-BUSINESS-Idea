import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-8 bg-white border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm leading-relaxed">
          This MicroSaaS agent helps entrepreneurs discover profitable AI business ideas and automation opportunities using built-in Google Gemini intelligence. 
          It is a lightweight business automation tool designed for rapid ideation.
        </p>
        <p className="text-gray-400 text-xs mt-4">
          &copy; {new Date().getFullYear()} AI Business Generator. All rights reserved.
        </p>
      </div>
    </footer>
  );
};