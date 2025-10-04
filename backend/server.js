const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3001;

// OBLIGATOIRE: Configuration trust proxy
app.set('trust proxy', 1);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connexion MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "QuickSkills",
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connecté: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Erreur de connexion MongoDB: ${error.message}`);
    process.exit(1);
  }
};

// Schéma de données pour les leçons Excel VBA
const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    default: 5, // durée en minutes
  },
  difficulty: {
    type: String,
    enum: ['débutant', 'intermédiaire', 'avancé'],
    default: 'débutant',
  },
  category: {
    type: String,
    default: 'Excel VBA',
  },
  codeExamples: [{
    title: String,
    code: String,
    explanation: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Lesson = mongoose.model('Lesson', lessonSchema);

// Routes API

// GET toutes les leçons
app.get('/QuickSkills/lessons', async (req, res) => {
  try {
    const lessons = await Lesson.find().sort({ createdAt: -1 });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET une leçon par ID
app.get('/QuickSkills/lessons/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Leçon non trouvée' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST créer une nouvelle leçon
app.post('/QuickSkills/lessons', async (req, res) => {
  try {
    const lesson = new Lesson(req.body);
    const newLesson = await lesson.save();
    res.status(201).json(newLesson);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT mettre à jour une leçon
app.put('/QuickSkills/lessons/:id', async (req, res) => {
  try {
    req.body.updatedAt = Date.now();
    const lesson = await Lesson.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!lesson) {
      return res.status(404).json({ message: 'Leçon non trouvée' });
    }
    res.json(lesson);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE supprimer une leçon
app.delete('/QuickSkills/lessons/:id', async (req, res) => {
  try {
    const lesson = await Lesson.findByIdAndDelete(req.params.id);
    if (!lesson) {
      return res.status(404).json({ message: 'Leçon non trouvée' });
    }
    res.json({ message: 'Leçon supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Route de test
app.get('/QuickSkills/', (req, res) => {
  res.json({
    message: 'API QuickSkills - Mini-leçons Excel VBA de 5 minutes',
    version: '1.0.0',
    endpoints: [
      'GET /QuickSkills/lessons - Obtenir toutes les leçons',
      'GET /QuickSkills/lessons/:id - Obtenir une leçon',
      'POST /QuickSkills/lessons - Créer une leçon',
      'PUT /QuickSkills/lessons/:id - Mettre à jour une leçon',
      'DELETE /QuickSkills/lessons/:id - Supprimer une leçon',
    ]
  });
});

// Démarrage du serveur
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
    console.log(`API disponible à: http://localhost:${PORT}/QuickSkills/`);
  });
};

startServer();
