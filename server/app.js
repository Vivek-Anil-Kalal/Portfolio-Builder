const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const portfolioRoutes = require('./modules/portfolio/portfolio.routes');
// const contactRoutes = require('./modules/contact/contact.routes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
// app.use('/api/contact', contactRoutes); // Mount as /api/contact/:slug for sending messages
app.use('/', (req, res) => res.send('API is running...'));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));