const express = require('express');
const app = express();

const connectDB = require('./config/db');
connectDB();

app.use(express.json());

const noteRoutes = require('./routes/noteRoutes');
app.use('/notes', noteRoutes);


const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);


app.get('/', (req, res) => (
    res.send('My notes API is running')
));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});





