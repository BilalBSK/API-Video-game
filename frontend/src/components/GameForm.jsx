import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './GameForm.css';

function GameForm({ game, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    titre: '',
    genre: [],
    plateforme: [],
    editeur: '',
    developpeur: '',
    annee_sortie: '',
    metacritic_score: '',
    temps_jeu_heures: '',
    termine: false,
    image_url: ''
  });

  const [genreInput, setGenreInput] = useState('');
  const [plateformeInput, setPlateformeInput] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageSource, setImageSource] = useState('url'); // 'url' ou 'file'

  useEffect(() => {
    if (game) {
      setFormData({
        titre: game.titre || '',
        genre: game.genre || [],
        plateforme: game.plateforme || [],
        editeur: game.editeur || '',
        developpeur: game.developpeur || '',
        annee_sortie: game.annee_sortie || '',
        metacritic_score: game.metacritic_score || '',
        temps_jeu_heures: game.temps_jeu_heures || '',
        termine: game.termine || false,
        image_url: game.image_url || ''
      });
      if (game.image_url) {
        setImagePreview(game.image_url);
      }
    }
  }, [game]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (name === 'image_url' && value) {
      setImagePreview(value);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImagePreview(base64String);
        setFormData(prev => ({
          ...prev,
          image_url: base64String
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddGenre = () => {
    if (genreInput.trim()) {
      setFormData(prev => ({
        ...prev,
        genre: [...prev.genre, genreInput.trim()]
      }));
      setGenreInput('');
    }
  };

  const handleRemoveGenre = (index) => {
    setFormData(prev => ({
      ...prev,
      genre: prev.genre.filter((_, i) => i !== index)
    }));
  };

  const handleAddPlateforme = () => {
    if (plateformeInput.trim()) {
      setFormData(prev => ({
        ...prev,
        plateforme: [...prev.plateforme, plateformeInput.trim()]
      }));
      setPlateformeInput('');
    }
  };

  const handleRemovePlateforme = (index) => {
    setFormData(prev => ({
      ...prev,
      plateforme: prev.plateforme.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const submitData = {
      ...formData,
      annee_sortie: formData.annee_sortie ? parseInt(formData.annee_sortie) : undefined,
      metacritic_score: formData.metacritic_score ? parseFloat(formData.metacritic_score) : undefined,
      temps_jeu_heures: formData.temps_jeu_heures ? parseFloat(formData.temps_jeu_heures) : undefined
    };

    // Nettoyer les champs vides
    Object.keys(submitData).forEach(key => {
      if (submitData[key] === '' || submitData[key] === null || submitData[key] === undefined) {
        delete submitData[key];
      }
    });

    onSubmit(submitData);
  };

  return (
    <motion.div 
      className="form-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.div 
        className="form-container"
        initial={{ scale: 0.8, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.8, y: 50, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {game ? '✏️ Modifier le jeu' : '➕ Ajouter un nouveau jeu'}
        </motion.h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>🎮 Titre *</label>
            <input
              type="text"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              required
              placeholder="Ex: Super Mario Bros"
            />
          </div>

          {/* Upload d'image */}
          <div className="form-group">
            <label>🖼️ Jaquette du jeu</label>
            <div className="image-source-toggle">
              <button
                type="button"
                className={imageSource === 'url' ? 'active' : ''}
                onClick={() => setImageSource('url')}
              >
                🌐 URL
              </button>
              <button
                type="button"
                className={imageSource === 'file' ? 'active' : ''}
                onClick={() => setImageSource('file')}
              >
                📁 Fichier
              </button>
            </div>

            <AnimatePresence mode="wait">
              {imageSource === 'url' ? (
                <motion.div
                  key="url"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <input
                    type="url"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleChange}
                    placeholder="https://exemple.com/jaquette.jpg"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="file"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {imagePreview && (
              <motion.div 
                className="image-preview"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <img src={imagePreview} alt="Aperçu" onError={(e) => e.target.style.display = 'none'} />
                <button
                  type="button"
                  className="remove-image"
                  onClick={() => {
                    setImagePreview(null);
                    setFormData(prev => ({ ...prev, image_url: '' }));
                  }}
                >
                  ✕
                </button>
              </motion.div>
            )}
          </div>

          <div className="form-group">
            <label>🎯 Genre *</label>
            <div className="array-input">
              <input
                type="text"
                value={genreInput}
                onChange={(e) => setGenreInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddGenre())}
                placeholder="Ajouter un genre"
              />
              <motion.button 
                type="button" 
                onClick={handleAddGenre}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                +
              </motion.button>
            </div>
            <div className="tags">
              <AnimatePresence>
                {formData.genre.map((g, index) => (
                  <motion.span
                    key={index}
                    className="tag"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {g}
                    <button type="button" onClick={() => handleRemoveGenre(index)}>×</button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="form-group">
            <label>💻 Plateforme *</label>
            <div className="array-input">
              <input
                type="text"
                value={plateformeInput}
                onChange={(e) => setPlateformeInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddPlateforme())}
                placeholder="Ajouter une plateforme"
              />
              <motion.button 
                type="button" 
                onClick={handleAddPlateforme}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                +
              </motion.button>
            </div>
            <div className="tags">
              <AnimatePresence>
                {formData.plateforme.map((p, index) => (
                  <motion.span
                    key={index}
                    className="tag"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {p}
                    <button type="button" onClick={() => handleRemovePlateforme(index)}>×</button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>🏢 Éditeur</label>
              <input
                type="text"
                name="editeur"
                value={formData.editeur}
                onChange={handleChange}
                placeholder="Ex: Nintendo"
              />
            </div>

            <div className="form-group">
              <label>👨‍💻 Développeur</label>
              <input
                type="text"
                name="developpeur"
                value={formData.developpeur}
                onChange={handleChange}
                placeholder="Ex: Nintendo EPD"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>📅 Année de sortie</label>
              <input
                type="number"
                name="annee_sortie"
                value={formData.annee_sortie}
                onChange={handleChange}
                min="1970"
                max={new Date().getFullYear()}
                placeholder="2023"
              />
            </div>

            <div className="form-group">
              <label>⭐ Score Metacritic (0-100)</label>
              <input
                type="number"
                name="metacritic_score"
                value={formData.metacritic_score}
                onChange={handleChange}
                min="0"
                max="100"
                placeholder="85"
              />
            </div>

            <div className="form-group">
              <label>⏱️ Temps de jeu (heures)</label>
              <input
                type="number"
                name="temps_jeu_heures"
                value={formData.temps_jeu_heures}
                onChange={handleChange}
                min="0"
                step="0.1"
                placeholder="50"
              />
            </div>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="termine"
                checked={formData.termine}
                onChange={handleChange}
              />
              ✅ Jeu terminé
            </label>
          </div>

          <div className="form-actions">
            <motion.button 
              type="button" 
              onClick={onCancel} 
              className="btn-cancel"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Annuler
            </motion.button>
            <motion.button 
              type="submit" 
              className="btn-submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {game ? '💾 Modifier' : '➕ Ajouter'}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

export default GameForm;
