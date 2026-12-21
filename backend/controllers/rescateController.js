
const Rescate = require('../models/Rescate');

// GET: Obtener todos los rescates
exports.obtenerRescates = async (req, res) => {
    try {
        const rescates = await Rescate.find().sort({ fecha: -1 });
        res.status(200).json(rescates);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar los rescates',
            error: error.message
        });
    }
};

// GET: Obtener un rescate por ID
exports.obtenerRescatePorId = async (req, res) => {
    try {
        const rescate = await Rescate.findById(req.params.id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json(rescate);
    } catch (error) {
        res.status(400).json({
            mensaje: 'ID de rescate no válido'
        });
    }
};

// POST: Registrar un rescate
exports.crearRescate = async (req, res) => {
    try {
        const nuevoRescate = new Rescate(req.body);
        const rescateGuardado = await nuevoRescate.save();

        res.status(201).json({
            mensaje: 'Rescate registrado correctamente',
            datos: rescateGuardado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'No se pudo registrar el rescate',
            error: error.message
        });
    }
};

// PUT: Actualizar un rescate
exports.actualizarRescate = async (req, res) => {
    try {
        const rescateActualizado = await Rescate.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!rescateActualizado) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate actualizado correctamente',
            datos: rescateActualizado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el rescate',
            error: error.message
        });
    }
};

// DELETE: Eliminar un rescate
exports.eliminarRescate = async (req, res) => {
    try {
        const rescateEliminado = await Rescate.findByIdAndDelete(
            req.params.id
        );

        if (!rescateEliminado) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate eliminado correctamente'
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'ID de rescate no válido'
        });
    }
};
