import React from 'react'
import GameCard from './GameCard'
import { Game } from '@/services/gamesService'

interface GameListProps {
  games: Game[];
  hasMore?: boolean;
  onLoadMore?: () => void;
  loadingMore?: boolean;
}

const GameList = ({ games, hasMore, onLoadMore, loadingMore }: GameListProps) => {
  return (
    <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
            <GameCard
                key={game.id}
                id={game.id}
                name={game.name}
                genre={game.genre}
                price={game.price}
                image={game.image}
                description={game.description}
                isNew={game.isNew}
            />
        ))}
        </div>
        {hasMore && (
            <div className="flex justify-center mt-8">
                <button 
                    onClick={onLoadMore}
                    disabled={loadingMore}
                    className="bg-gray-700 text-white px-8 py-3 rounded-lg font-medium uppercase hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {loadingMore && (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    )}
                    {loadingMore ? 'Loading...' : 'See More'}
                </button>
            </div>
        )}
    </>
  )
}

export default GameList
