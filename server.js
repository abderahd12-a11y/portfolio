const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false
}));
app.use(flash());

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.get('/', (req, res) => {
    console.log('Accès à la page d\'accueil');
    res.render('index', {
        title: 'Mon Portfolio',
        skills: [
            { name: 'HTML5', icon: 'fab fa-html5', level: 95 },
            { name: 'CSS3', icon: 'fab fa-css3-alt', level: 90 },
            { name: 'JavaScript', icon: 'fab fa-js', level: 88 },
            { name: 'TypeScript', icon: 'fab fa-js', level: 85 },
            { name: 'Node.js', icon: 'fab fa-node-js', level: 90 },
            { name: 'React', icon: 'fab fa-react', level: 92 },
            { name: 'Vue.js', icon: 'fab fa-vuejs', level: 85 },
            { name: 'Angular', icon: 'fab fa-angular', level: 80 },
            { name: 'Python', icon: 'fab fa-python', level: 85 },
            { name: 'Java', icon: 'fab fa-java', level: 82 },
            { name: 'PHP', icon: 'fab fa-php', level: 80 },
            { name: 'C#', icon: 'fab fa-microsoft', level: 78 },
            { name: 'MySQL', icon: 'fas fa-database', level: 88 },
            { name: 'MongoDB', icon: 'fas fa-leaf', level: 85 },
            { name: 'PostgreSQL', icon: 'fas fa-database', level: 82 },
            { name: 'Git', icon: 'fab fa-git-alt', level: 90 },
            { name: 'Docker', icon: 'fab fa-docker', level: 85 },
            { name: 'AWS', icon: 'fab fa-aws', level: 80 }
        ],
        devopsSkills: [
            { name: 'Docker', icon: 'fab fa-docker', level: 85 },
            { name: 'Kubernetes', icon: 'fas fa-cube', level: 75 },
            { name: 'Jenkins', icon: 'fab fa-jenkins', level: 80 },
            { name: 'GitHub Actions', icon: 'fab fa-github', level: 88 },
            { name: 'AWS', icon: 'fab fa-aws', level: 80 },
            { name: 'Azure', icon: 'fab fa-microsoft', level: 75 },
            { name: 'Linux', icon: 'fab fa-linux', level: 85 },
            { name: 'Nginx', icon: 'fas fa-server', level: 82 },
            { name: 'CI/CD', icon: 'fas fa-sync-alt', level: 85 },
            { name: 'Terraform', icon: 'fas fa-mountain', level: 70 }
        ],
        projects: [
            {
                title: 'E-Commerce Platform',
                description: 'Plateforme e-commerce complète avec React, Node.js et MongoDB. Système de paiement intégré, gestion des stocks et interface admin.',
                image: '/images/ecommerce.jpg',
                link: '#',
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
                github: 'https://github.com/username/ecommerce'
            },
            {
                title: 'Task Management App',
                description: 'Application de gestion de tâches avec Vue.js et Firebase. Fonctionnalités temps réel, collaboration d\'équipe et notifications.',
                image: '/images/taskapp.jpg',
                link: '#',
                technologies: ['Vue.js', 'Firebase', 'CSS3', 'JavaScript'],
                github: 'https://github.com/username/taskapp'
            },
            {
                title: 'Weather Dashboard',
                description: 'Tableau de bord météo avec API temps réel, cartes interactives et prédictions. Interface responsive et animations fluides.',
                image: '/images/weather.jpg',
                link: '#',
                technologies: ['JavaScript', 'API Integration', 'Chart.js', 'CSS3'],
                github: 'https://github.com/username/weather-dashboard'
            },
            {
                title: 'Portfolio Website',
                description: 'Site portfolio responsive avec animations CSS, formulaire de contact et système de blog intégré.',
                image: '/images/portfolio.jpg',
                link: '#',
                technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js'],
                github: 'https://github.com/username/portfolio'
            },
            {
                title: 'Social Media Dashboard',
                description: 'Dashboard pour réseaux sociaux avec analytics, planification de posts et gestion multi-comptes.',
                image: '/images/social.jpg',
                link: '#',
                technologies: ['React', 'Node.js', 'MySQL', 'Chart.js'],
                github: 'https://github.com/username/social-dashboard'
            },
            {
                title: 'DevOps Pipeline',
                description: 'Pipeline CI/CD complet avec Docker, Kubernetes et GitHub Actions. Déploiement automatisé sur AWS.',
                image: '/images/devops.jpg',
                link: '#',
                technologies: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions'],
                github: 'https://github.com/username/devops-pipeline'
            }
        ]
    });
});

// Connect to MongoDB (optional for local development)
if (process.env.MONGODB_URI) {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log('Connected to MongoDB'))
        .catch((err) => console.error('MongoDB connection error:', err));
} else {
    console.log('MongoDB connection skipped (not required for portfolio display)');
}

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Une erreur est survenue!');
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(`Dossier des vues: ${path.join(__dirname, 'views')}`);
    console.log(`Dossier public: ${path.join(__dirname, 'public')}`);
}); 