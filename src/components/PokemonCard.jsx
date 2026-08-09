import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { getPokemonDetails } from '../services/pokeApi';
import { Activity } from 'lucide-react';

const PokemonCard = ({ name, url }) => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getPokemonDetails(url);
        setPokemon(data);
      } catch (error) {
        console.error("Error loading pokemon details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [url]);

  if (loading) {
    return (
      <div className="glass-card h-64 flex flex-col items-center justify-center animate-pulse">
        <Activity className="w-8 h-8 text-primary-300 animate-spin" />
      </div>
    );
  }

  if (!pokemon) return null;

  // Format ID to 3 digits
  const formattedId = `#${pokemon.id.toString().padStart(3, '0')}`;
  
  return (
    <Link to={`/pokemon/${pokemon.id}`} className="group block">
      <div className="glass-card h-full p-5 flex flex-col items-center hover:scale-105 hover:shadow-2xl hover:border-primary-300">
        <div className="w-full flex justify-end">
          <span className="text-xs font-bold text-slate-400 bg-white/50 px-2 py-1 rounded-full">{formattedId}</span>
        </div>
        
        <div className="relative w-32 h-32 mt-2 mb-4">
          <div className="absolute inset-0 bg-primary-100 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
          <img 
            src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default} 
            alt={name}
            className="relative z-10 w-full h-full object-contain drop-shadow-lg"
          />
        </div>
        
        <h2 className="text-xl font-bold capitalize text-slate-800 mb-3">{name}</h2>
        
        <div className="flex gap-2 flex-wrap justify-center">
          {pokemon.types.map((typeInfo) => (
            <span 
              key={typeInfo.type.name} 
              className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600 border border-slate-200 capitalize"
            >
              {typeInfo.type.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default PokemonCard;
