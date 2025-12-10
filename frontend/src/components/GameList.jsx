import './GameList.css';

function GameList({ games, onEdit, onDelete, onToggleFavorite }) {
  if (games.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎮</div>
        <p>📭 Aucun jeu dans votre collection</p>
        <p className="empty-hint">Ajoutez votre premier jeu pour commencer !</p>
      </div>
    );
  }

  return (
    <div className="game-list">
      {games.map(game => (
        <div key={game.id} className="game-card">
          {/* Jaquette du jeu */}
          <div className="game-cover-container">
            {game.image_url ? (
              <div className="game-cover">
                <img 
                  src={game.image_url} 
                  alt={game.titre}
                  className="game-cover-image"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="game-cover-placeholder" style={{ display: 'none' }}>
                  <span>🎮</span>
                </div>
              </div>
            ) : (
              <div className="game-cover">
                <div className="game-cover-placeholder">
                  <span>🎮</span>
                </div>
              </div>
            )}
          </div>

          <div className="game-content">
            <div className="game-header">
              <h3>{game.titre}</h3>
              <button
                className={`favorite-btn ${game.favori ? 'active' : ''}`}
                onClick={() => onToggleFavorite(game.id)}
                title={game.favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              >
                ⭐
              </button>
            </div>
            
            <div className="game-info">
              <div className="info-row">
                <span className="label">🎯 Genre:</span>
                <span className="value">{game.genre?.join(', ') || 'N/A'}</span>
              </div>
              <div className="info-row">
                <span className="label">💻 Plateforme:</span>
                <span className="value">{game.plateforme?.join(', ') || 'N/A'}</span>
              </div>
              {game.editeur && (
                <div className="info-row">
                  <span className="label">🏢 Éditeur:</span>
                  <span className="value">{game.editeur}</span>
                </div>
              )}
              {game.developpeur && (
                <div className="info-row">
                  <span className="label">👨‍💻 Développeur:</span>
                  <span className="value">{game.developpeur}</span>
                </div>
              )}
              {game.annee_sortie && (
                <div className="info-row">
                  <span className="label">📅 Année:</span>
                  <span className="value">{game.annee_sortie}</span>
                </div>
              )}
              {game.metacritic_score !== undefined && (
                <div className="info-row">
                  <span className="label">⭐ Metacritic:</span>
                  <span className={`value score score-${getScoreClass(game.metacritic_score)}`}>
                    {game.metacritic_score}/100
                  </span>
                </div>
              )}
              {game.temps_jeu_heures !== undefined && (
                <div className="info-row">
                  <span className="label">⏱️ Temps:</span>
                  <span className="value">{game.temps_jeu_heures}h</span>
                </div>
              )}
              <div className="info-row">
                <span className="label">📊 Statut:</span>
                <span className={`value badge ${game.termine ? 'completed' : 'in-progress'}`}>
                  {game.termine ? '✅ Terminé' : '🎮 En cours'}
                </span>
              </div>
            </div>

            <div className="game-actions">
              <button className="btn-edit" onClick={() => onEdit(game)}>
                ✏️ Modifier
              </button>
              <button className="btn-delete" onClick={() => onDelete(game.id)}>
                🗑️ Supprimer
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function getScoreClass(score) {
  if (score >= 80) return 'excellent';
  if (score >= 60) return 'good';
  if (score >= 40) return 'average';
  return 'poor';
}

export default GameList;
