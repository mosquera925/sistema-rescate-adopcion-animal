
const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },

    especie: {
        type: String,
        required: true,
        enum: ['perro', 'gato', 'fauna-silvestre']
    },

    ubicacion: {
        type: String,
        required: true,
        trim: true,
        minlength: 5,
        maxlength: 200
    },

    fecha: {
        type: Date,
        required: true
    },

    prioridad: {
        type: String,
        required: true,
        enum: ['alta', 'media', 'baja']
    },

    descripcion: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 1000
    },

    reportante: {
        type: String,
        required: true,
        enum: ['ciudadano', 'voluntario', 'veterinario', 'refugio']
    }

}, {
    timestamps: true,
    versionKey: false
});

module.exports = mongoose.model('Rescate', rescateSchema);
