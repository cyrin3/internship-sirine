const bcrypt = require("bcrypt");
const Utilisateur = require('../models/utilisateur');

exports.createUtilisateur = async (req, res) => {
  try {
    // Hash password before saving
    if (req.body.motDePasse) {
      const salt = await bcrypt.genSalt(10);
      req.body.motDePasse = await bcrypt.hash(req.body.motDePasse, salt);
    }
    const utilisateur = new Utilisateur(req.body);
    await utilisateur.save();
    res.status(201).json(utilisateur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find().select("-motDePasse").populate('departement');
    res.json(utilisateurs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUtilisateurById = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select("-motDePasse").populate('departement');
    if (!utilisateur) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.json(utilisateur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUtilisateur = async (req, res) => {
  try {
    if (req.body.motDePasse) {
      const salt = await bcrypt.genSalt(10);
      req.body.motDePasse = await bcrypt.hash(req.body.motDePasse, salt);
    }
    const utilisateur = await Utilisateur.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-motDePasse").populate('departement');
    if (!utilisateur) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.json(utilisateur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteUtilisateur = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findByIdAndDelete(req.params.id);
    if (!utilisateur) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
