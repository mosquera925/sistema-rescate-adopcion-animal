
const express = require('express');
const router = express.Router();

const {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
} = require('../controllers/rescateController');

// Consultar todos los rescates
router.get('/', obtenerRescates);

// Consultar un rescate por ID
router.get('/:id', obtenerRescatePorId);

// Registrar un rescate
router.post('/', crearRescate);

// Actualizar un rescate
router.put('/:id', actualizarRescate);

// Eliminar un rescate
router.delete('/:id', eliminarRescate);

module.exports = router;
