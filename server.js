import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import projectRoutes from './routes/projectRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import Project from './models/Project.js';

// Load env variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging (simple middleware)
app.use((req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
  next();
});

// Routes
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running smoothly' });
});

// Error Handler Middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Seed data function
const seedProjects = async () => {
  try {
    const count = await Project.countDocuments();
    if (count === 0) {
      console.log('No projects found in database. Seeding initial projects...');
      
      const seedData = [
        {
          title: 'E-Commerce Premium Storefront',
          description: 'A full-featured digital shop with secure payment processing mock integration, dynamic Redux state management, custom search/filter controls, and a detailed administration dashboard for handling inventory and orders.',
          image: '/images/project-ecommerce.png',
          technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
          githubLink: 'https://github.com/hajarabee/ecommerce-store',
          liveLink: 'https://ecommerce-store-demo.netlify.app'
        },
        {
          title: 'AI-Powered Task Analytics Dashboard',
          description: 'An interactive project tracking platform presenting complex workload graphs, team performance metrics, smart task scheduling assistance, and detailed reporting files available for export.',
          image: '/images/project-analytics.png',
          technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git & GitHub'],
          githubLink: 'https://github.com/hajarabee/task-analytics',
          liveLink: 'https://task-analytics-demo.netlify.app'
        },
        {
          title: 'Creative Web Design Sandbox',
          description: 'A visual CSS playground containing multiple beautiful custom layout templates, dynamic styling modules, interactive canvas drawings, and a utility tool converting visual palettes to HSL values.',
          image: '/images/project-design.png',
          technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'],
          githubLink: 'https://github.com/hajarabee/design-sandbox',
          liveLink: 'https://design-sandbox-demo.netlify.app'
        }
      ];

      await Project.insertMany(seedData);
      console.log('Seeding completed successfully!');
    } else {
      console.log(`Database already contains ${count} projects. Skipping seeding.`);
    }
  } catch (error) {
    console.error('Error seeding projects:', error.message);
  }
};

// Start Server and seed
app.listen(PORT, async () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  await seedProjects();
});
