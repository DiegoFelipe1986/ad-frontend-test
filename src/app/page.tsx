'use client'
import { useState, useEffect } from 'react'
import GenreFilter from "@/components/games/GenreFilter";
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import GameList from "@/components/games/GameList";
import { fetchGames, Game } from "@/services/gamesService";

export default function Home() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState<string>('');
  const [availableGenres, setAvailableGenres] = useState<string[]>([]);

  useEffect(() => {
    const loadGames = async () => {
      try {
        const gamesData = await fetchGames(selectedGenre, currentPage);
        if (currentPage === 1) {
          setGames(gamesData.games);
          setAvailableGenres(gamesData.availableFilters);
        } else {
          setGames(prev => [...prev, ...gamesData.games]);
        }
        setHasMore(currentPage < gamesData.totalPages);
      } catch (error) {
        console.error('Error loading games:', error);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    loadGames();
  }, [currentPage, selectedGenre]);

  const handleLoadMore = () => {
    setLoadingMore(true);
    setCurrentPage(prev => prev + 1);
  };

  const handleGenreChange = (genre: string) => {
    setSelectedGenre(genre);
    setCurrentPage(1);
    setGames([]);
    setLoading(true);
  };

  return (
    <>
		<main className="min-h-screen">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-start mb-6 mt-8">
					<h1 className="text-3xl font-bold text-gray-800">
						Top Sellers
					</h1>
					<div className="mb-8">
						<GenreFilter 
							availableGenres={availableGenres}
							selectedGenre={selectedGenre}
							onGenreChange={handleGenreChange}
						/>
					</div>
				</div>
			</div>
			<hr className="border-gray-200 mt-8" />
			
			<div className="container mx-auto px-4 mt-8 mb-8">
				{loading ? <LoadingSpinner /> : <GameList games={games} hasMore={hasMore} onLoadMore={handleLoadMore} loadingMore={loadingMore} />}
			</div>
		</main>
    </>
  )
}
