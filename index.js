require('dotenv').config();

const express = require('express');
const app = express();

const connectDB = require('./config/db');
connectDB();

app.use(express.json());

const noteRoutes = require('./routes/noteRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api/notes', noteRoutes);
app.use('/api', authRoutes);



app.get('/', (req, res) => (
    res.send('My notes API is running')
));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});





