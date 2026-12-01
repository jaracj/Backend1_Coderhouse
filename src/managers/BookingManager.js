
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../data/bookings.json');

class BookingManager {
    constructor(serviceManager) {
        this.bookings = [];
        this.serviceManager = serviceManager;
    }

    async init() {
        try {
            const data = await fs.readFile(filePath, 'utf-8');
            this.bookings = JSON.parse(data);

            if (!Array.isArray(this.bookings)) {
                this.bookings = [];
            }
        } catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }

            this.bookings = [];
            await this.#saveToFile();
        }
    }

    async #saveToFile() {
        await fs.writeFile(
            filePath,
            JSON.stringify(this.bookings, null, 2),
            'utf-8'
        );
    }

    async createBooking(bookingData) {
        const { clientName, clientEmail, date, time, status } = bookingData;

        if (
            typeof clientName !== 'string' || !clientName.trim() ||
            typeof clientEmail !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) ||
            typeof date !== 'string' || !date.trim() ||
            typeof time !== 'string' || !time.trim() ||
            typeof status !== 'string' || !status.trim()
        ) {
            throw new Error('Los datos de la reserva son inválidos o incompletos');
        }

        const newId = this.bookings.length > 0
            ? Math.max(...this.bookings.map(b => b.id)) + 1
            : 1;

        const newBooking = {
            id: newId,
            clientName: clientName.trim(),
            clientEmail: clientEmail.trim(),
            date,
            time,
            status,
            services: []
        };

        this.bookings.push(newBooking);

        await this.#saveToFile();

        return newBooking;
    }

    getBookingById(id) {
        return this.bookings.find(b => b.id === id) || null;
    }

    async addServiceToBooking(bookingId, serviceId) {
        const booking = this.getBookingById(bookingId);

        if (!booking) {
            throw new Error('Reserva no encontrada');
        }

        await this.serviceManager.init();
        const service = this.serviceManager.getServiceById(serviceId);

        if (!service) {
            throw new Error('Servicio no encontrado');
        }

        const existingService = booking.services.find(
            s => s.service === serviceId
        );

        if (existingService) {
            existingService.quantity += 1;
        } else {
            booking.services.push({
                service: serviceId,
                quantity: 1
            });
        }

        await this.#saveToFile();

        return booking;
    }
}

export default BookingManager;
