const mongoose = require('mongoose');

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error('No se encontró MONGODB_URI en .env');
    }

    await mongoose.connect(uri, {
        dbName: 'sistema_rescate'
    });

    console.log('MongoDB conectado correctamente');
    console.log('Base de datos:', mongoose.connection.name);
};

module.exports = connectDB;