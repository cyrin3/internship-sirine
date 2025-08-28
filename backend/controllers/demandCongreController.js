const DemandCongre = require('../models/DemandCongre');
const Utilisateur = require("../models/utilisateur")


exports.createDemandCongre = async (req, res) => {
  try {
    const user = await Utilisateur.findById(req.body.utilisateur);
    if(!user){
      return res.status(404).json({error:"Utilisateur non trouvé"})
    }
    const demandCongre = req.body;
    if(!demandCongre.dateDebut || !demandCongre.dateFin || !demandCongre.reason){
      return res.status(400).json({error:"Veuillez fournir tous les champs requis"})
    }
    const newDemandCongre = new DemandCongre({
      utilisateur: user._id,
      dateDebut: demandCongre.dateDebut,
      dateFin: demandCongre.dateFin,
      reason: demandCongre.reason,
      etat:  'pending'
    });
    newDemandCongre.save();
    return res.status(201).json({
      message:"Demande de congé créée avec succès"
    })
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};


exports.accepterDemandCongre = async (req, res) => {
  try {
    const demandCongre = await DemandCongre.findById(req.params.id);
    if (!demandCongre) {
      return res.status(404).json({ error: "Demande non trouvée" });
    }
    // Calculate number of days between dateDebut and dateFin (inclusive)
    const dateDebut = new Date(demandCongre.dateDebut);
    const dateFin = new Date(demandCongre.dateFin);
    const timeDiff = dateFin.getTime() - dateDebut.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;

    // Update user's soldCongre
    const utilisateur = await Utilisateur.findById(demandCongre.utilisateur);
    if (!utilisateur) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    utilisateur.soldCongre = Math.max(0, utilisateur.soldCongre - days);
    await utilisateur.save();

    demandCongre.etat = "approved";
    await demandCongre.save();
    return res.status(200).json({ message: `Demande de congé acceptée avec succès. ${days} jours retirés du solde.` });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

exports.refuserDemandCOngre = async (req, res) => {
  try{
    const demandCongre = await DemandCongre.findById(req.params.id);
    demandCongre.etat="rejected";
    demandCongre.save();
    return res.status(200).json({message:"Demande de congé refusée avec succès"})
    
  }catch(err){
    return res.status(500).json({ error: err.message });
  }
}

exports.getAllDemandCongres = async (req, res) => {
  try {
    // Sort by creation date (descending)
    const demandCongres = await DemandCongre.find()
      .sort({ createdAt: -1 })
      .populate({
        path: 'utilisateur',
        select: '-motDePasse'
      });
    res.json(demandCongres);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDemandCongreById = async (req, res) => {
  try {
    const demandCongre = await DemandCongre.findById(req.params.id).populate(
      {
        path: 'utilisateur',
        select: '-motDePasse'
      }
    );
    if (!demandCongre) return res.status(404).json({ error: 'Demande non trouvée' });
    res.json(demandCongre);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getDemandCongreByUserId= async(req,res)=>{
  try{
    const demandCongre = await DemandCongre.find({utilisateur:req.params.userId}).sort({ createdAt: -1 })
      if (!demandCongre) return res.status(404).json({ error: 'Demande non trouvée' });
    res.status(200).json(demandCongre)
  }catch(err)
  {
    res.status(500).json({error:err.message})
  }
}

