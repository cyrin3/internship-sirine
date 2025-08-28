const Departement = require('../models/departement');

exports.createDepartement = async (req, res) => {
  try {
    const departement = new Departement(req.body);
    await departement.save();
    res.status(201).json(departement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getDepartements = async (req, res) => {
  try {
    const departements = await Departement.find();
    res.json(departements);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDepartementById = async (req, res) => {
  try {
    const departement = await Departement.findById(req.params.id);
    if (!departement) return res.status(404).json({ error: 'Département non trouvé' });
    res.json(departement);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateDepartement = async (req, res) => {
  try {
    const departement = await Departement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!departement) return res.status(404).json({ error: 'Département non trouvé' });
    res.json(departement);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteDepartement = async (req, res) => {
  try {
    const departement = await Departement.findByIdAndDelete(req.params.id);
    if (!departement) return res.status(404).json({ error: 'Département non trouvé' });
    res.json({ message: 'Département supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
