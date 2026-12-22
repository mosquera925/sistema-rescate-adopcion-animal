
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const connectDB = require('./config/database');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API del Sistema de Control de Rescate y Adopción Animal',
        estado: 'Funcionando correctamente'
    });
});

// Rutas de rescates
app.use('/api/rescates', rescateRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

         app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor ejecutándose en el puerto ${PORT}`);
           console.log(`API de rescates disponible en /api/rescates`);
        });
    } catch (error) {
        console.error('No se pudo iniciar el servidor:', error.message);
        process.exit(1);
    }
};

startServer();