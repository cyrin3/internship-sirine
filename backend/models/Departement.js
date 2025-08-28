const mongoose = require('mongoose');

const departementSchema = new mongoose.Schema({
    nom: {
        type: String,
        required: true
    },
    descrisption:{
        type: String
    },
});

module.exports = mongoose.model('Departement', departementSchema);