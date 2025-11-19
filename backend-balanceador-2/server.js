const express = require('express');
const os = require('os');
const app = express();
require('dotenv').config();

const  PORT = process.env.PORT || 3000;

// Middleware para logging
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Endpoint principal
app.get('/', (req, res) => {
    const serverInfo = {
        server: os.hostname(),
        ip: req.headers['x-forwarded-for'] || req.connection.remoteAddress,
        timestamp: new Date().toISOString(),
        message: `Respondido por ${os.hostname()}`
    };
    res.json(serverInfo);
});

app.listen(PORT, () => {
    console.log(`Backend corriendo en puerto ${PORT}`);
    console.log(`Hostname: ${os.hostname()}`);
});