const bcrypt = require("bcrypt");
const Responsable = require('../models/Responsable');
const connectDB = require('../config/db');

exports.seedResponsable = async function () {
  await connectDB();

  const hashedPassword = await bcrypt.hash('motdepasse123', 10);

  const responsableData = {
    nom: 'responsable',
    prenom: 'test',
    email: 'reponsable@rh.com',
    motDePasse: hashedPassword,
  };

  // Avoid duplicate seed
  const exists = await Responsable.findOne({ email: responsableData.email });
  if (!exists) {
    await Responsable.create(responsableData);
    console.log('Responsable seeded');
  } else {
    console.log('Responsable already exists');
  }
}

