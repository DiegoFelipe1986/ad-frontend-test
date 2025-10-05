const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export interface Game {
  id: string;
  name: string;
  genre: string;
  price: number;
  image: string;
  description: string;
  isNew: boolean;
}

export interface GamesResponse {
  games: Game[];
  availableFilters: string[];
  totalPages: number;
  currentPage: number;
}

export const fetchGames = async (
  genre?: string,
  page: number = 1
): Promise<GamesResponse> => {
  const params = new URLSearchParams();
  
  if (genre && genre !== 'all') {
    params.append('genre', genre);
  }
  params.append('page', page.toString());

  const response = await fetch(`${API_URL}/games?${params.toString()}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch games');
  }

  return response.json();
};
