import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getPokemonDetails, getPokemonSpecies } from '../services/pokeApi';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowLeft, Ruler, Weight, Shield, Sword, Heart, Zap, Info } from 'lucide-react';

const statIcons = {
  hp: <Heart className="w-4 h-4 text-red-500" />,
  attack: <Sword className="w-4 h-4 text-orange-500" />,
  defense: <Shield className="w-4 h-4 text-blue-500" />,
  'special-attack': <Zap className="w-4 h-4 text-yellow-500" />,
  'special-defense': <Shield className="w-4 h-4 text-teal-500" />,
  speed: <Zap className="w-4 h-4 text-purple-500" />
};

const PokemonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pokemonData, speciesData] = await Promise.all([
          getPokemonDetails(id),
          getPokemonSpecies(id)
        ]);
        setPokemon(pokemonData);
        setSpecies(speciesData);
      } catch (error) {
        console.error("Error loading pokemon details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <LoadingSpinner message="Obteniendo información del Pokémon..." />;
  }

  if (!pokemon) {
    return (
      <div className="text-center py-12 glass rounded-2xl">
        <p className="text-slate-500 text-lg">No se encontró el Pokémon.</p>
        <button onClick={() => navigate('/')} className="mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg">Volver</button>
      </div>
    );
  }

  // Get spanish description if available, otherwise english
  const flavorTextEntry = species?.flavor_text_entries.find(entry => entry.language.name === 'es') || 
                          species?.flavor_text_entries.find(entry => entry.language.name === 'en');
  const description = flavorTextEntry ? flavorTextEntry.flavor_text.replace(/\\f/g, ' ') : 'Sin descripción disponible.';
  
  const formattedId = `#${pokemon.id.toString().padStart(3, '0')}`;
  const imageUrl = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center space-x-2 text-slate-600 hover:text-primary-600 transition-colors bg-white/50 px-4 py-2 rounded-xl backdrop-blur-sm w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Volver a la lista</span>
      </button>

      <div className="glass rounded-3xl overflow-hidden shadow-2xl border-white/60">
        <div className="relative bg-gradient-to-br from-primary-100 to-white pt-12 pb-24 px-8 text-center">
          <div className="absolute top-6 right-8 text-4xl font-black text-white/50 mix-blend-overlay">
            {formattedId}
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black capitalize text-slate-800 drop-shadow-sm relative z-10">
            {pokemon.name}
          </h1>
          
          <div className="flex gap-3 justify-center mt-6 relative z-10">
            {pokemon.types.map((typeInfo) => (
              <span 
                key={typeInfo.type.name} 
                className="px-5 py-2 text-sm font-bold tracking-wide rounded-full bg-white/80 text-slate-700 shadow-sm border border-white capitalize backdrop-blur-md"
              >
                {typeInfo.type.name}
              </span>
            ))}
          </div>

          <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 z-20">
            <img 
              src={imageUrl} 
              alt={pokemon.name}
              className="w-full h-full object-contain drop-shadow-2xl hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-md pt-32 pb-12 px-8 sm:px-12">
          
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <p className="text-lg text-slate-600 leading-relaxed font-medium italic">
              "{description}"
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
              <Weight className="w-6 h-6 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500 font-medium">Peso</span>
              <span className="text-lg font-bold text-slate-800">{pokemon.weight / 10} kg</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center text-center">
              <Ruler className="w-6 h-6 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500 font-medium">Altura</span>
              <span className="text-lg font-bold text-slate-800">{pokemon.height / 10} m</span>
            </div>
            <div className="glass-card p-4 flex flex-col items-center justify-center text-center col-span-2 md:col-span-2">
              <Info className="w-6 h-6 text-slate-400 mb-2" />
              <span className="text-sm text-slate-500 font-medium">Habilidades</span>
              <div className="flex flex-wrap justify-center gap-2 mt-1">
                {pokemon.abilities.map(a => (
                  <span key={a.ability.name} className="capitalize text-sm font-bold text-slate-800">
                    {a.ability.name.replace('-', ' ')}
                    {a.is_hidden && <span className="text-xs font-normal text-slate-500 ml-1">(Oculta)</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Estadísticas Base</h3>
            <div className="space-y-4 max-w-2xl mx-auto">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name} className="flex items-center">
                  <div className="w-40 flex items-center gap-2 capitalize text-slate-600 font-medium text-sm">
                    {statIcons[stat.stat.name]}
                    {stat.stat.name.replace('-', ' ')}
                  </div>
                  <div className="w-12 text-right font-bold text-slate-800 mr-4">
                    {stat.base_stat}
                  </div>
                  <div className="flex-1 bg-slate-200 rounded-full h-2.5 overflow-hidden shadow-inner">
                    <div 
                      className="bg-primary-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PokemonDetail;
