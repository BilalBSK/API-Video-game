import { motion } from 'framer-motion';
import './Stats.css';

function Stats({ stats }) {
  if (!stats) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="stats-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        📊 Statistiques de la Collection
      </motion.h2>

      <motion.div 
        className="stats-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="stat-card" variants={itemVariants} whileHover={{ scale: 1.1, rotate: 2 }}>
          <div className="stat-icon">🎮</div>
          <div className="stat-value">{stats.total_jeux}</div>
          <div className="stat-label">Jeux au total</div>
        </motion.div>

        <motion.div className="stat-card" variants={itemVariants} whileHover={{ scale: 1.1, rotate: -2 }}>
          <div className="stat-icon">⏱️</div>
          <div className="stat-value">{Math.round(stats.temps_jeu_total_heures)}h</div>
          <div className="stat-label">Temps de jeu total</div>
        </motion.div>

        <motion.div className="stat-card" variants={itemVariants} whileHover={{ scale: 1.1, rotate: 2 }}>
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats.jeux_termines}</div>
          <div className="stat-label">Jeux terminés</div>
        </motion.div>

        <motion.div className="stat-card" variants={itemVariants} whileHover={{ scale: 1.1, rotate: -2 }}>
          <div className="stat-icon">⭐</div>
          <div className="stat-value">{stats.jeux_favoris}</div>
          <div className="stat-label">Favoris</div>
        </motion.div>

        <motion.div className="stat-card" variants={itemVariants} whileHover={{ scale: 1.1, rotate: 2 }}>
          <div className="stat-icon">📈</div>
          <div className="stat-value">{stats.score_metacritic_moyen.toFixed(1)}</div>
          <div className="stat-label">Score Metacritic moyen</div>
        </motion.div>
      </motion.div>

      {stats.genres_populaires.length > 0 && (
        <motion.div 
          className="stats-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3>🎮 Genres les plus populaires</h3>
          <div className="list-stats">
            {stats.genres_populaires.map((item, index) => (
              <motion.div 
                key={index} 
                className="list-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <span>{item.genre}</span>
                <span className="count">{item.count}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {stats.plateformes_populaires.length > 0 && (
        <motion.div 
          className="stats-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3>💻 Plateformes les plus utilisées</h3>
          <div className="list-stats">
            {stats.plateformes_populaires.map((item, index) => (
              <motion.div 
                key={index} 
                className="list-item"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <span>{item.platform}</span>
                <span className="count">{item.count}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

export default Stats;
