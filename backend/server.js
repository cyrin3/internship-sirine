const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db")
const seedResponsable = require('./seed/init.js');


dotenv.config();
const app = express();

//configuration 
app.use(express.json())
app.use(cors());

//routes 
const utilisateurRoutes = require('./routes/utilisateur');
const departementRoutes = require('./routes/departement');
const congreRoutes = require('./routes/congre');
const authRoutes = require('./routes/auth');

app.use('/api/utilisateurs', utilisateurRoutes);
app.use('/api/departements', departementRoutes);
app.use('/api/congres', congreRoutes);
app.use('/api/auth', authRoutes);


connectDB().then(async () => {
    await seedResponsable.seedResponsable();
    console.log('Database connected and Responsable seeded if not existing');
}).catch(err => {
    console.error('Database connection error:', err);
});
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})