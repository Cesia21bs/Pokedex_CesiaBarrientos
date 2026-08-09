import { Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import PokemonDetail from './pages/PokemonDetail';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pokemon/:id" element={<PokemonDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
