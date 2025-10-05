import React from 'react'
import GameCard from './GameCard'
import { Game } from '@/services/gamesService'

interface GameListProps {
  games: Game[];
}

const GameList = ({ games }: GameListProps) => {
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
                isNew={game.isNew}
            />
        ))}
        </div>
    </>
  )
}

export default GameList
