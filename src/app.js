import express from 'express';
import servicesRouter from './routes/services.router.js';
import bookingsRouter from './routes/bookings.router.js';

const app = express();

app.use(express.json());

app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API de Servicios y Reservas funcionando'
    });
});

export default app;