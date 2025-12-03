import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InputSection } from './components/InputSection';
import { IdeaCard } from './components/IdeaCard';
import { generateBusinessIdeas } from './services/geminiService';
import { BusinessIdea, LoadingState } from './types';

const App: React.FC = () => {
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [error, setError] = useState<string | null>(null);

  const handleDiscover = useCallback(async (domain: string) => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    setIdeas([]); // Clear previous results

    try {
      const results = await generateBusinessIdeas(domain);
      if (results.length === 0) {
        setError("No ideas generated. Try a different keyword.");
        setLoadingState(LoadingState.ERROR);
      } else {
        setIdeas(results);
        setLoadingState(LoadingState.SUCCESS);
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while connecting to the AI agent. Please check your API key or try again later.");
      setLoadingState(LoadingState.ERROR);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 sm:py-12">
        <InputSection onDiscover={handleDiscover} loadingState={loadingState} />

        {loadingState === LoadingState.ERROR && (
          <div className="max-w-3xl mx-auto mt-8 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg text-center">
            {error}
          </div>
        )}

        {ideas.length > 0 && (
          <section className="mt-12 animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Generated Business Opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {ideas.map((idea, index) => (
                <IdeaCard key={`${idea.name}-${index}`} idea={idea} index={index} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;