import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import GameList from './components/GameList';
import GameForm from './components/GameForm';
import Stats from './components/Stats';
import SearchBar from './components/SearchBar';

function App() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [filters, setFilters] = useState({});
  const [stats, setStats] = useState(null);

  const API_URL = 'http://localhost:3000/api';

  // Charger les jeux
  const fetchGames = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      if (filters.genre) queryParams.append('genre', filters.genre);
      if (filters.plateforme) queryParams.append('plateforme', filters.plateforme);
      if (filters.termine !== undefined) queryParams.append('termine', filters.termine);
      if (filters.favori !== undefined) queryParams.append('favori', filters.favori);
      if (filters.search) queryParams.append('search', filters.search);

      const url = `${API_URL}/games${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        setGames(data.data);
      } else {
        setError(data.message || 'Erreur lors du chargement');
      }
    } catch (err) {
      setError('Erreur de connexion au serveur');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Charger les statistiques
  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (err) {
      console.error('Erreur lors du chargement des stats:', err);
    }
  };

  useEffect(() => {
    fetchGames();
    fetchStats();
  }, [filters]);

  // Ajouter un jeu
  const handleAddGame = async (gameData) => {
    try {
      const response = await fetch(`${API_URL}/games`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameData)
      });
      const data = await response.json();
      
      if (data.success) {
        await fetchGames();
        await fetchStats();
        setShowForm(false);
        setEditingGame(null);
      } else {
        alert('Erreur: ' + (data.errors?.join(', ') || data.message));
      }
    } catch (err) {
      alert('Erreur lors de l\'ajout du jeu');
      console.error(err);
    }
  };

  // Modifier un jeu
  const handleUpdateGame = async (id, gameData) => {
    try {
      const response = await fetch(`${API_URL}/games/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gameData)
      });
      const data = await response.json();
      
      if (data.success) {
        await fetchGames();
        await fetchStats();
        setShowForm(false);
        setEditingGame(null);
      } else {
        alert('Erreur: ' + (data.errors?.join(', ') || data.message));
      }
    } catch (err) {
      alert('Erreur lors de la modification du jeu');
      console.error(err);
    }
  };

  // Supprimer un jeu
  const handleDeleteGame = async (id) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce jeu ?')) return;
    
    try {
      const response = await fetch(`${API_URL}/games/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json();
      
      if (data.success) {
        await fetchGames();
        await fetchStats();
      } else {
        alert('Erreur: ' + data.message);
      }
    } catch (err) {
      alert('Erreur lors de la suppression du jeu');
      console.error(err);
    }
  };

  // Toggle favori
  const handleToggleFavorite = async (id) => {
    try {
      const response = await fetch(`${API_URL}/games/${id}/favorite`, {
        method: 'POST'
      });
      const data = await response.json();
      
      if (data.success) {
        await fetchGames();
        await fetchStats();
      }
    } catch (err) {
      console.error('Erreur lors de la modification du favori:', err);
    }
  };

  // Exporter les données
  const handleExport = async () => {
    try {
      const response = await fetch(`${API_URL}/games/export/json`);
      const data = await response.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'games_export.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Erreur lors de l\'export');
      console.error(err);
    }
  };

  const handleEdit = (game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingGame(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎮 Ma Collection de Jeux Vidéo</h1>
        <div className="header-actions">
          <button onClick={handleExport} className="btn btn-secondary">
            📥 Exporter
          </button>
          <button 
            onClick={() => setShowForm(true)} 
            className="btn btn-primary"
          >
            ➕ Ajouter un jeu
          </button>
        </div>
      </header>

      {stats && <Stats stats={stats} />}

      <SearchBar filters={filters} setFilters={setFilters} />

      <AnimatePresence>
        {showForm && (
          <GameForm
            game={editingGame}
            onSubmit={editingGame ? (data) => handleUpdateGame(editingGame.id, data) : handleAddGame}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>

      {loading ? (
        <div className="loading">Chargement...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <GameList
          games={games}
          onEdit={handleEdit}
          onDelete={handleDeleteGame}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}

export default App;

