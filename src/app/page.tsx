'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCount();
  }, []);

  async function fetchCount() {
    try {
      const res = await fetch('/api/counter');
      const data = await res.json();
      setCount(data.count);
    } catch (error) {
      console.error('Error fetching count:', error);
    }
  }

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch('/api/counter', { method: 'POST' });
      const data = await res.json();
      setCount(data.count);
    } catch (error) {
      console.error('Error incrementing:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-8">
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
          JoaoCount
        </h1>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20">
          <p className="text-white/80 text-lg mb-4">Contador global</p>
          <div className="text-7xl md:text-9xl font-bold text-white mb-8 tabular-nums">
            {count === null ? '...' : count.toLocaleString()}
          </div>

          <button
            onClick={handleClick}
            disabled={loading}
            className="bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-12 rounded-full text-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
          >
            {loading ? 'Contando...' : 'Clique aqui!'}
          </button>
        </div>

        <p className="text-white/60 text-sm">
          Cada clique incrementa o contador no banco de dados
        </p>
      </div>
    </div>
  );
}
