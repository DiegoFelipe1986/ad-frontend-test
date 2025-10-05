'use client'
import { useState, useEffect } from 'react'
import GenreFilter from "@/components/games/GenreFilter";
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import GameList from "@/components/games/GameList";
import { fetchGames, Game } from "@/services/gamesService";

export default function Home() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGames = async () => {
      try {
        const gamesData = await fetchGames();
        setGames(gamesData.games);
      } catch (error) {
        console.error('Error loading games:', error);
      } finally {
        setLoading(false);
      }
    };

    loadGames();
  }, []);

  return (
    <>
		<main className="min-h-screen">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-start mb-6">
					<h1 className="text-3xl font-bold text-gray-800 mt-8">
					Top Sellers
				</h1>

				</div>
				<div className="mb-8">
					<GenreFilter />
				</div>
				
			</div>
			<hr className="border-gray-200 mt-8" />
			
			<div className="container mx-auto px-4 mt-8 mb-8">
				{loading ? <LoadingSpinner /> : <GameList games={games} />}
			</div>
		</main>
    </>
  )
}
