import express from 'express';
import { ObjectId } from 'mongodb';
import { getCollection } from '../config/database.js';
import { validateGame } from '../utils/validation.js';

const router = express.Router();

// POST /api/games - Ajouter un nouveau jeu
router.post('/', async (req, res) => {
  try {
    const validation = validateGame(req.body, false);
    
    if (!validation.isValid) {
      return res.status(400).json({ 
        success: false, 
        errors: validation.errors 
      });
    }

    const collection = await getCollection();
    const now = new Date();
    
    const game = {
      ...req.body,
      date_ajout: now,
      date_modification: now,
      favori: false
    };

    const result = await collection.insertOne(game);
    
    res.status(201).json({
      success: true,
      message: 'Jeu ajouté avec succès',
      data: { ...game, id: result.insertedId.toString() }
    });
  } catch (error) {
    console.error('Erreur POST /api/games:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de l\'ajout du jeu',
      error: error.message 
    });
  }
});

// GET /api/games - Lister tous les jeux (avec recherche et filtrage)
router.get('/', async (req, res) => {
  try {
    const collection = await getCollection();
    const { genre, plateforme, termine, favori, search } = req.query;
    
    let query = {};
    
    // Filtre par genre
    if (genre) {
      query.genre = { $in: [genre] };
    }
    
    // Filtre par plateforme
    if (plateforme) {
      query.plateforme = { $in: [plateforme] };
    }
    
    // Filtre par statut terminé
    if (termine !== undefined) {
      query.termine = termine === 'true';
    }
    
    // Filtre par favori
    if (favori !== undefined) {
      query.favori = favori === 'true';
    }
    
    // Recherche textuelle (titre, éditeur, développeur)
    if (search) {
      query.$or = [
        { titre: { $regex: search, $options: 'i' } },
        { editeur: { $regex: search, $options: 'i' } },
        { developpeur: { $regex: search, $options: 'i' } }
      ];
    }
    
    const games = await collection.find(query).toArray();
    
    // Formater les résultats
    const formattedGames = games.map(game => ({
      id: game._id.toString(),
      titre: game.titre,
      genre: game.genre,
      plateforme: game.plateforme,
      editeur: game.editeur,
      developpeur: game.developpeur,
      annee_sortie: game.annee_sortie,
      metacritic_score: game.metacritic_score,
      temps_jeu_heures: game.temps_jeu_heures,
      termine: game.termine,
      favori: game.favori || false,
      image_url: game.image_url || '',
      date_ajout: game.date_ajout,
      date_modification: game.date_modification
    }));
    
    res.json({
      success: true,
      count: formattedGames.length,
      data: formattedGames
    });
  } catch (error) {
    console.error('Erreur GET /api/games:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de la récupération des jeux',
      error: error.message 
    });
  }
});

// GET /api/games/:id - Obtenir un jeu spécifique
router.get('/:id', async (req, res) => {
  try {
    const collection = await getCollection();
    
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'ID invalide' 
      });
    }
    
    const game = await collection.findOne({ _id: new ObjectId(req.params.id) });
    
    if (!game) {
      return res.status(404).json({ 
        success: false, 
        message: 'Jeu non trouvé' 
      });
    }
    
    res.json({
      success: true,
      data: {
        id: game._id.toString(),
        titre: game.titre,
        genre: game.genre,
        plateforme: game.plateforme,
        editeur: game.editeur,
        developpeur: game.developpeur,
        annee_sortie: game.annee_sortie,
        metacritic_score: game.metacritic_score,
        temps_jeu_heures: game.temps_jeu_heures,
        termine: game.termine,
        favori: game.favori || false,
        image_url: game.image_url || '',
        date_ajout: game.date_ajout,
        date_modification: game.date_modification
      }
    });
  } catch (error) {
    console.error('Erreur GET /api/games/:id:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de la récupération du jeu',
      error: error.message 
    });
  }
});

// PUT /api/games/:id - Modifier un jeu
router.put('/:id', async (req, res) => {
  try {
    const collection = await getCollection();
    
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'ID invalide' 
      });
    }
    
    const validation = validateGame(req.body, true);
    
    if (!validation.isValid) {
      return res.status(400).json({ 
        success: false, 
        errors: validation.errors 
      });
    }
    
    const updateData = {
      ...req.body,
      date_modification: new Date()
    };
    
    const result = await collection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updateData }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Jeu non trouvé' 
      });
    }
    
    const updatedGame = await collection.findOne({ _id: new ObjectId(req.params.id) });
    
    res.json({
      success: true,
      message: 'Jeu modifié avec succès',
      data: {
        id: updatedGame._id.toString(),
        titre: updatedGame.titre,
        genre: updatedGame.genre,
        plateforme: updatedGame.plateforme,
        editeur: updatedGame.editeur,
        developpeur: updatedGame.developpeur,
        annee_sortie: updatedGame.annee_sortie,
        metacritic_score: updatedGame.metacritic_score,
        temps_jeu_heures: updatedGame.temps_jeu_heures,
        termine: updatedGame.termine,
        favori: updatedGame.favori || false,
        image_url: updatedGame.image_url || '',
        date_ajout: updatedGame.date_ajout,
        date_modification: updatedGame.date_modification
      }
    });
  } catch (error) {
    console.error('Erreur PUT /api/games/:id:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de la modification du jeu',
      error: error.message 
    });
  }
});

// DELETE /api/games/:id - Supprimer un jeu
router.delete('/:id', async (req, res) => {
  try {
    const collection = await getCollection();
    
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'ID invalide' 
      });
    }
    
    const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Jeu non trouvé' 
      });
    }
    
    res.json({
      success: true,
      message: 'Jeu supprimé avec succès'
    });
  } catch (error) {
    console.error('Erreur DELETE /api/games/:id:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de la suppression du jeu',
      error: error.message 
    });
  }
});

// POST /api/games/:id/favorite - Toggle favori
router.post('/:id/favorite', async (req, res) => {
  try {
    const collection = await getCollection();
    
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'ID invalide' 
      });
    }
    
    const game = await collection.findOne({ _id: new ObjectId(req.params.id) });
    
    if (!game) {
      return res.status(404).json({ 
        success: false, 
        message: 'Jeu non trouvé' 
      });
    }
    
    const newFavoriteStatus = !(game.favori || false);
    
    await collection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { 
        $set: { 
          favori: newFavoriteStatus,
          date_modification: new Date()
        } 
      }
    );
    
    res.json({
      success: true,
      message: newFavoriteStatus ? 'Jeu ajouté aux favoris' : 'Jeu retiré des favoris',
      data: { favori: newFavoriteStatus }
    });
  } catch (error) {
    console.error('Erreur POST /api/games/:id/favorite:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de la modification du favori',
      error: error.message 
    });
  }
});

// GET /api/games/export - Export des données
router.get('/export/json', async (req, res) => {
  try {
    const collection = await getCollection();
    const games = await collection.find({}).toArray();
    
    const formattedGames = games.map(game => ({
      id: game._id.toString(),
      titre: game.titre,
      genre: game.genre,
      plateforme: game.plateforme,
      editeur: game.editeur,
      developpeur: game.developpeur,
      annee_sortie: game.annee_sortie,
      metacritic_score: game.metacritic_score,
      temps_jeu_heures: game.temps_jeu_heures,
      termine: game.termine,
      favori: game.favori || false,
      image_url: game.image_url || '',
      date_ajout: game.date_ajout,
      date_modification: game.date_modification
    }));
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=games_export.json');
    res.json(formattedGames);
  } catch (error) {
    console.error('Erreur GET /api/games/export:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur lors de l\'export',
      error: error.message 
    });
  }
});

export default router;

