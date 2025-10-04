# QuickSkills

Une application React Native Expo pour créer et consulter des mini-leçons de 5 minutes sur Excel VBA.

## Structure du projet

```
QuickSkills/
├── frontend/          # Application Expo React Native
│   ├── App.js
│   ├── package.json
│   └── ...
├── backend/           # Serveur Node.js Express
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── ...
└── README.md
```

## Configuration

### Backend

Le backend utilise:
- **Port**: 3001
- **Base de données**: MongoDB (collection: QuickSkills)
- **URL publique**: https://mabouya.servegame.com/QuickSkills/

### Frontend

Le frontend utilise:
- **React Native Expo**
- **API Backend**: https://mabouya.servegame.com/QuickSkills/

## Installation

Les dépendances sont déjà installées. Si vous devez les réinstaller:

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## Lancement

### Démarrer le serveur backend

```bash
cd /home/cheetoh/pi-agent/repo/QuickSkills/backend && npm start
```

Le serveur démarrera sur le port 3001.

### Démarrer le frontend Expo

```bash
cd frontend
npm start
```

Puis scannez le QR code avec l'application Expo Go sur votre téléphone.

## API Endpoints

- `GET /QuickSkills/` - Informations sur l'API
- `GET /QuickSkills/lessons` - Obtenir toutes les leçons
- `GET /QuickSkills/lessons/:id` - Obtenir une leçon spécifique
- `POST /QuickSkills/lessons` - Créer une nouvelle leçon
- `PUT /QuickSkills/lessons/:id` - Mettre à jour une leçon
- `DELETE /QuickSkills/lessons/:id` - Supprimer une leçon

## Modèle de données (Lesson)

```javascript
{
  title: String,           // Titre de la leçon
  description: String,     // Description courte
  content: String,         // Contenu détaillé
  duration: Number,        // Durée en minutes (défaut: 5)
  difficulty: String,      // 'débutant', 'intermédiaire', 'avancé'
  category: String,        // Catégorie (défaut: 'Excel VBA')
  codeExamples: [{         // Exemples de code
    title: String,
    code: String,
    explanation: String
  }],
  createdAt: Date,
  updatedAt: Date
}
```

## Configuration Caddy

Le Caddyfile a été mis à jour pour router les requêtes `/QuickSkills*` vers le backend sur le port 3001.

## Technologies utilisées

### Frontend
- React Native
- Expo
- React Hooks (useState, useEffect)

### Backend
- Node.js
- Express.js
- MongoDB avec Mongoose
- CORS
- dotenv

## Fonctionnalités

- Consultation des leçons Excel VBA
- Création de nouvelles leçons
- Affichage détaillé des leçons
- Suppression de leçons
- Tri par difficulté
- Interface mobile responsive
