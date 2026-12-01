
import express from 'express';
import ServiceManager from '../managers/ServiceManager.js';
import BookingManager from '../managers/BookingManager.js';

const router = express.Router();

const serviceManager = new ServiceManager();
await serviceManager.init();

const bookingManager = new BookingManager(serviceManager);
await bookingManager.init();

// POST
router.post('/', async (req, res) => {
    try {
        const newBooking = await bookingManager.createBooking(req.body);

        res.status(201).json(newBooking);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// GET
router.get('/:bid', (req, res) => {
    const id = Number(req.params.bid);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'ID inválido' });
    }

    const booking = bookingManager.getBookingById(id);

    if (!booking) {
        return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    res.status(200).json(booking);
});

// POST
router.post('/:bid/services/:sid', async (req, res) => {
    try {
        const bookingId = Number(req.params.bid);
        const serviceId = Number(req.params.sid);

        if (
            !Number.isInteger(bookingId) || bookingId <= 0 ||
            !Number.isInteger(serviceId) || serviceId <= 0
        ) {
            return res.status(400).json({ error: 'ID inválido' });
        }

        const updatedBooking = await bookingManager.addServiceToBooking(
            bookingId,
            serviceId
        );

        res.status(200).json(updatedBooking);

    } catch (error) {
        const status =
            error.message.includes('no encontrada') ||
            error.message.includes('no encontrado')
                ? 404
                : 400;

        res.status(status).json({ error: error.message });
    }
});

export default router;
