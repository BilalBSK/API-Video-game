# 🎮 API de Gestion de Collection de Jeux Vidéo

Application complète pour gérer votre collection personnelle de jeux vidéo avec une API RESTful (Express + MongoDB) et une interface graphique moderne (React + Vite).

## 📋 Structure du Projet

```
API-VideoGame-Boukhorissa/
├── backend/          # API Express + MongoDB
│   ├── config/       # Configuration MongoDB
│   ├── routes/       # Routes API
│   ├── utils/        # Utilitaires (validation)
│   └── server.js     # Serveur Express
│
└── frontend/         # Interface React + Vite
    └── src/
        ├── components/  # Composants React
        └── App.jsx      # Application principale
```

## 🚀 Installation

### Prérequis
- Node.js (v18+)
- MongoDB (local ou distant)

### Backend

```bash
cd backend
npm install
```

Créez un fichier `.env` dans `backend/` :
```
MONGODB_URI=mongodb://localhost:27017
DB_NAME=game_collection_db
PORT=3000
```

### Frontend

```bash
cd frontend
npm install
```

## ▶️ Démarrage

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Le serveur démarre sur http://localhost:3000

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```
L'interface démarre sur http://localhost:5173

## 📡 Endpoints API

### CRUD de base
- `POST /api/games` - Ajouter un jeu
- `GET /api/games` - Lister tous les jeux
- `GET /api/games/:id` - Obtenir un jeu
- `PUT /api/games/:id` - Modifier un jeu
- `DELETE /api/games/:id` - Supprimer un jeu

### Fonctionnalités avancées
- `GET /api/games?genre=RPG&plateforme=PC` - Recherche et filtrage
- `GET /api/stats` - Statistiques de la collection
- `POST /api/games/:id/favorite` - Toggle favori
- `GET /api/games/export/json` - Export JSON

## 🎯 Fonctionnalités

✅ CRUD complet (Create, Read, Update, Delete)
✅ Recherche et filtrage avancés
✅ Système de favoris
✅ Statistiques détaillées
✅ Export des données
✅ Interface graphique moderne et responsive
✅ Validation des données
✅ Gestion d'erreurs

## 📝 Structure des données

```json
{
  "id": "string",
  "titre": "string",
  "genre": ["string"],
  "plateforme": ["string"],
  "editeur": "string",
  "developpeur": "string",
  "annee_sortie": "number",
  "metacritic_score": "number",
  "temps_jeu_heures": "number",
  "termine": "boolean",
  "favori": "boolean",
  "date_ajout": "date",
  "date_modification": "date"
}
```

## 🛠️ Technologies

- **Backend**: Express.js, MongoDB
- **Frontend**: React, Vite
- **Validation**: Logique personnalisée
- **Styling**: CSS moderne avec gradients

