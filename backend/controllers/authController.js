const Utilisateur = require('../models/utilisateur');
const Responsable = require('../models/Responsable');
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { email, motDePasse } = req.body;
  try {
    // Try to find user
    let user = await Utilisateur.findOne({ email });
    let role = 'utilisateur';
    if (!user) {
      // If not found, try responsable
      user = await Responsable.findOne({ email });
      role = 'responsable';
    }
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur ou responsable non trouvé' });
    }
    // Check password
    const isMatch = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!isMatch) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }
    // Generate token
    const token = jwt.sign(
      { id: user._id, role },
      process.env.JWT_SECRET || 'votre_secret',
      { expiresIn: '1d' }
    );
    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
