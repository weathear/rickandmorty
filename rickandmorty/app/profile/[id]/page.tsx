import React from "react";
import Link from "next/link";
import Image from "next/image";

export default async function Profile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  
  if (!res.ok) {
    return (
      <div className="flex flex-col items-center justify-center p-24">
        <h1 className="text-2xl font-bold mb-4">Character not found</h1>
        <Link 
          href="/"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const character = await res.json();

  return (
    <div className="flex flex-col items-center p-8 max-w-2xl mx-auto min-h-screen">
      <div className="w-full flex justify-start mb-6">
        <Link 
          href="/"
          className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-700 transition font-medium"
        >
          &larr; Back
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl overflow-hidden w-full border border-gray-200 dark:border-gray-800">
        <div className="relative w-full h-80">
          <Image
            src={character.image}
            alt={character.name}
            fill
            sizes="(max-width: 768px) 100vw, 42rem"
            className="object-cover"
            priority
          />
        </div>
        
        <div className="p-8">
          <h1 className="text-4xl font-black mb-4 dark:text-white text-gray-900">{character.name}</h1>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${character.status === 'Alive' ? 'bg-green-500' : character.status === 'Dead' ? 'bg-red-500' : 'bg-gray-500'}`}></span>
              <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                {character.status} - {character.species}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Gender</h3>
                <p className="text-lg text-gray-900 dark:text-white">{character.gender}</p>
              </div>
              
              <div>
                <h3 className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Origin</h3>
                <p className="text-lg text-gray-900 dark:text-white">{character.origin.name}</p>
              </div>
              
              <div className="md:col-span-2">
                <h3 className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Last known location</h3>
                <p className="text-lg text-gray-900 dark:text-white">{character.location.name}</p>
              </div>
              
              <div>
                <h3 className="text-sm text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mb-1">Episodes</h3>
                <p className="text-lg text-gray-900 dark:text-white">{character.episode.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
