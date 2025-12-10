import { motion, AnimatePresence } from 'framer-motion';
import './SearchBar.css';

function SearchBar({ filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value || undefined
    }));
  };

  const handleCheckbox = (e) => {
    const { name, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: checked ? true : undefined
    }));
  };

  const clearFilters = () => {
    setFilters({});
  };

  const hasFilters = Object.keys(filters).some(key => filters[key] !== undefined && filters[key] !== '');

  return (
    <motion.div 
      className="search-bar"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="search-input-group">
        <motion.input
          type="text"
          name="search"
          placeholder="🔍 Rechercher par titre, éditeur, développeur..."
          value={filters.search || ''}
          onChange={handleChange}
          className="search-input"
          whileFocus={{ scale: 1.02 }}
        />
      </div>

      <div className="filters">
        <motion.div 
          className="filter-group"
          whileHover={{ scale: 1.05 }}
        >
          <label>🎯 Genre</label>
          <input
            type="text"
            name="genre"
            placeholder="Ex: RPG"
            value={filters.genre || ''}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div 
          className="filter-group"
          whileHover={{ scale: 1.05 }}
        >
          <label>💻 Plateforme</label>
          <input
            type="text"
            name="plateforme"
            placeholder="Ex: PC"
            value={filters.plateforme || ''}
            onChange={handleChange}
          />
        </motion.div>

        <motion.div 
          className="filter-group checkbox-filter"
          whileHover={{ scale: 1.05 }}
        >
          <label>
            <input
              type="checkbox"
              name="termine"
              checked={filters.termine === true}
              onChange={handleCheckbox}
            />
            ✅ Terminés uniquement
          </label>
        </motion.div>

        <motion.div 
          className="filter-group checkbox-filter"
          whileHover={{ scale: 1.05 }}
        >
          <label>
            <input
              type="checkbox"
              name="favori"
              checked={filters.favori === true}
              onChange={handleCheckbox}
            />
            ⭐ Favoris uniquement
          </label>
        </motion.div>

        <AnimatePresence>
          {hasFilters && (
            <motion.button 
              onClick={clearFilters} 
              className="clear-filters"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ✕ Effacer
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default SearchBar;
