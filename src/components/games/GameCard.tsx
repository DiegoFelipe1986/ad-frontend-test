
import Image from 'next/image';

interface GameCardProps {
    id: string;
    name: string;
    genre: string;
    price: number;
    image: string;
    isNew: boolean;
}

const GameCard = ({ id, name, genre, price, image, isNew }: GameCardProps) => {
  return (
    <>
        <div className="bg-white rounded-2xl border border-gray-300 w-full max-w-[380px] h-[436px] p-6 overflow-hidden mx-auto">
            <div className="relative p-3">
                <Image
                src={image}
                alt={name}
                width={332}
                height={240}
                className="w-full h-[240px] object-cover rounded-t-2xl border-t border-gray-300"
                />

                {isNew && (
                    <div className="absolute top-2 left-2 bg-gray-700 text-white px-2 py-1 rounded text-xs font-medium">
                        New
                    </div>
                )}
            </div>
        
            <div className="flex flex-col gap-5 mt-5">
                <div className="text-gray-400 text-xs uppercase">
                    {genre}
                </div>
                <div className="flex justify-between items-center">
                    <h3 className="text-black font-medium">{name}</h3>
                    <span className="text-black font-bold">${price}</span>
                </div>

                <button className="w-full bg-white border border-black text-black py-2 px-4 rounded uppercase text-sm font-medium hover:bg-gray-50 transition-colors">
                    dd to Cart
                </button>
            </div>
        </div>
    </>
  )
}

export default GameCard