export function validateGame(data, isUpdate = false) {
  const errors = [];

  // Validation du titre
  if (!isUpdate || data.titre !== undefined) {
    if (!data.titre || typeof data.titre !== 'string' || data.titre.trim().length === 0) {
      errors.push('Le titre est requis et doit être une chaîne non vide');
    }
  }

  // Validation du genre
  if (!isUpdate || data.genre !== undefined) {
    if (!Array.isArray(data.genre) || data.genre.length === 0) {
      errors.push('Le genre est requis et doit être un tableau avec au moins un élément');
    } else if (!data.genre.every(g => typeof g === 'string' && g.trim().length > 0)) {
      errors.push('Tous les genres doivent être des chaînes non vides');
    }
  }

  // Validation de la plateforme
  if (!isUpdate || data.plateforme !== undefined) {
    if (!Array.isArray(data.plateforme) || data.plateforme.length === 0) {
      errors.push('La plateforme est requise et doit être un tableau avec au moins un élément');
    } else if (!data.plateforme.every(p => typeof p === 'string' && p.trim().length > 0)) {
      errors.push('Toutes les plateformes doivent être des chaînes non vides');
    }
  }

  // Validation de l'éditeur
  if (data.editeur !== undefined && (typeof data.editeur !== 'string' || data.editeur.trim().length === 0)) {
    errors.push('L\'éditeur doit être une chaîne non vide');
  }

  // Validation du développeur
  if (data.developpeur !== undefined && (typeof data.developpeur !== 'string' || data.developpeur.trim().length === 0)) {
    errors.push('Le développeur doit être une chaîne non vide');
  }

  // Validation de l'année de sortie
  if (data.annee_sortie !== undefined) {
    const currentYear = new Date().getFullYear();
    if (typeof data.annee_sortie !== 'number' || 
        data.annee_sortie < 1970 || 
        data.annee_sortie > currentYear) {
      errors.push(`L'année de sortie doit être un nombre entre 1970 et ${currentYear}`);
    }
  }

  // Validation du score Metacritic
  if (data.metacritic_score !== undefined) {
    if (typeof data.metacritic_score !== 'number' || 
        data.metacritic_score < 0 || 
        data.metacritic_score > 100) {
      errors.push('Le score Metacritic doit être un nombre entre 0 et 100');
    }
  }

  // Validation du temps de jeu
  if (data.temps_jeu_heures !== undefined) {
    if (typeof data.temps_jeu_heures !== 'number' || data.temps_jeu_heures < 0) {
      errors.push('Le temps de jeu doit être un nombre positif');
    }
  }

  // Validation du statut terminé
  if (data.termine !== undefined && typeof data.termine !== 'boolean') {
    errors.push('Le champ "termine" doit être un booléen');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

