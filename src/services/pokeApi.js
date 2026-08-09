const BASE_URL = 'https://pokeapi.co/api/v2';

export const getPokemons = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error('Failed to fetch pokemon list');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching pokemons:', error);
    throw error;
  }
};

export const getPokemonDetails = async (urlOrId) => {
  try {
    const url = typeof urlOrId === 'string' && urlOrId.startsWith('http') 
      ? urlOrId 
      : `${BASE_URL}/pokemon/${urlOrId}`;
      
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch pokemon details');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching pokemon details:', error);
    throw error;
  }
};

export const getPokemonSpecies = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
    if (!response.ok) throw new Error('Failed to fetch pokemon species');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching pokemon species:', error);
    throw error;
  }
};
