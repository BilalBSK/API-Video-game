import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database.js';
import gamesRoutes from './routes/games.js';
import statsRoutes from './routes/stats.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/games', gamesRoutes);
app.use('/api/stats', statsRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Gestion de Collection de Jeux Vidéo',
    version: '1.0.0',
    endpoints: {
      games: '/api/games',
      stats: '/api/stats'
    }
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route non trouvée' 
  });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error('Erreur:', err);
  
  // Gestion spécifique pour les fichiers trop volumineux
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ 
      success: false, 
      message: 'Fichier trop volumineux. La taille maximale est de 10MB.',
      error: 'PayloadTooLargeError'
    });
  }
  
  res.status(500).json({ 
    success: false, 
    message: 'Erreur serveur interne',
    error: err.message 
  });
});

// Démarrage du serveur
async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Erreur au démarrage:', error);
    process.exit(1);
  }
}

startServer();

// Gestion de l'arrêt propre
process.on('SIGINT', async () => {
  console.log('\n⏹️  Arrêt du serveur...');
  process.exit(0);
});

