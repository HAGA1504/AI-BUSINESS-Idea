import React, { useState, useCallback } from 'react';
import { BusinessIdea } from '../types';
import { generateLaunchPlan } from '../services/geminiService';

interface IdeaCardProps {
  idea: BusinessIdea;
  index: number;
}

export const IdeaCard: React.FC<IdeaCardProps> = ({ idea, index }) => {
  const [plan, setPlan] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = useCallback(async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const generatedPlan = await generateLaunchPlan(idea.name);
      setPlan(generatedPlan);
    } catch (err) {
      setError("Failed to generate plan. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [idea.name]);

  return (
    <div 
      className="bg-white rounded-xl shadow-md p-6 border-l-8 border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="text-xl font-bold text-blue-700 mb-3 flex items-start gap-2">
        <span>💡</span> {idea.name}
      </h3>
      
      <div className="flex-grow space-y-4">
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Description</h4>
          <p className="text-gray-700 leading-relaxed">{idea.description}</p>
        </div>
        
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Market Analysis</h4>
          <p className="text-gray-700 text-sm italic border-l-2 border-gray-200 pl-3">{idea.marketPotential}</p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-dashed border-gray-200">
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Recommended AI Stack</h4>
        <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{idea.aiStack}</p>
      </div>

      <div className="mt-6">
        {!plan && !isGenerating && (
          <button
            onClick={handleGeneratePlan}
            className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-md font-medium text-sm transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <span>🚀</span> Generate Launch Plan
          </button>
        )}

        {isGenerating && (
          <div className="flex items-center justify-center p-3 text-sm text-green-700 bg-green-50 rounded-md animate-pulse">
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-green-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Designing strategy...
          </div>
        )}

        {error && (
          <div className="text-red-500 text-sm text-center mt-2 p-2 bg-red-50 rounded">
            {error}
          </div>
        )}

        {plan && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-gray-800 whitespace-pre-wrap font-mono leading-relaxed shadow-inner animate-fadeIn">
            {plan}
          </div>
        )}
      </div>
    </div>
  );
};