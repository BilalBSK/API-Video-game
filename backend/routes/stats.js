import express from 'express';
import { getCollection } from '../config/database.js';

const router = express.Router();

// GET /api/stats - Statistiques de la collection
router.get('/', async (req, res) => {
  try {
    const collection = await getCollection();
    
    const totalGames = await collection.countDocuments();
    
    const games = await collection.find({}).toArray();
    
    // Calcul des statistiques
    const totalPlayTime = games.reduce((sum, game) => sum + (game.temps_jeu_heures || 0), 0);
    const completedGames = games.filter(game => game.termine === true).length;
    const favoriteGames = games.filter(game => game.favori === true).length;
    
    // Score Metacritic moyen
    const gamesWithScore = games.filter(game => game.metacritic_score !== undefined && game.metacritic_score !== null);
    const averageScore = gamesWithScore.length > 0
      ? gamesWithScore.reduce((sum, game) => sum + game.metacritic_score, 0) / gamesWithScore.length
      : 0;
    
    // Genres les plus fréquents
    const genreCount = {};
    games.forEach(game => {
      if (game.genre && Array.isArray(game.genre)) {
        game.genre.forEach(genre => {
          genreCount[genre] = (genreCount[genre] || 0) + 1;
        });
      }
    });
    const topGenres = Object.entries(genreCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([genre, count]) => ({ genre, count }));
    
    // Plateformes les plus fréquentes
    const platformCount = {};
    games.forEach(game => {
      if (game.plateforme && Array.isArray(game.plateforme)) {
        game.plateforme.forEach(platform => {
          platformCount[platform] = (platformCount[platform] || 0) + 1;
        });
      }
    });
    const topPlatforms = Object.entries(platformCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([platform, count]) => ({ platform, count }));
    
    res.json({
      success: true,
      data: {
        total_jeux: totalGames,
        temps_jeu_total_heures: Math.round(totalPlayTime * 100) / 100,
        jeux_termines: completedGames,
        jeux_favoris: favoriteGames,
        score_metacritic_moyen: Math.round(averageScore * 100) / 100,
        genres_populaires: topGenres,
        plateformes_populaires: topPlatforms
      }
    });
  } catch (error) {
    console.error('Erreur GET /api/stats:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors du calcul des statistiques',
      error: error.message 
    });
  }
});

export default router;

