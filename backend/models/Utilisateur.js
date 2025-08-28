const mongoose = require('mongoose');

const utilisateurSchema = new mongoose.Schema({
	nom: {
		type: String,
		required: true
	},
	prenom: {
		type: String,
		required: true
	},
	email: {
		type: String,
		required: true,
		unique: true
	},
	motDePasse: {
		type: String,
		required: true
	},
	telephone: {
		type: String
	},
	soldCongre:{
		type: Number,
		default : 30
	},
	dateNaissance: {
		type: Date
	},
	departement: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'Departement'
	},
	dateCreation: {
		type: Date,
		default: Date.now
	}
});

module.exports = mongoose.model('Utilisateur', utilisateurSchema);
