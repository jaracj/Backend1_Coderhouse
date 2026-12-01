
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../data/services.json');

class ServiceManager {
    constructor() {
        this.services = [];
    }

    async init() {
        try {
            const data = await fs.readFile(filePath, 'utf-8');
            this.services = JSON.parse(data);
            
            if (!Array.isArray(this.services)) {
                this.services = [];
            }
        } catch (error) {
            if (error.code !== 'ENOENT') {
                throw error;
            }
            this.services = [];
            await this.#saveToFile();
        }
    }

    async #saveToFile() {
        await fs.writeFile(
            filePath,
            JSON.stringify(this.services, null, 2),
            'utf-8'
        );
    }

    #validateService(data) {
        const { name, description, duration, price, category, available } = data;

        if (
            typeof name !== 'string' || !name.trim() ||
            typeof description !== 'string' || !description.trim() ||
            typeof category !== 'string' || !category.trim() ||
            typeof duration !== 'number' || !Number.isFinite(duration) || duration <= 0 ||
            typeof price !== 'number' || !Number.isFinite(price) || price < 0 ||
            typeof available !== 'boolean'
        ) {
            throw new Error('Los datos del servicio son inválidos o incompletos');
        }
    }

    getServices(filters = {}) {
        let result = this.services;

        if (filters.category) {
            result = result.filter(
                s => s.category.toLowerCase() === filters.category.toLowerCase()
            );
        }

        if (filters.available !== undefined) {
            const isAvailable = filters.available === 'true';
            result = result.filter(s => s.available === isAvailable);
        }

        return result;
    }

    getServiceById(id) {
        return this.services.find(s => s.id === id) || null;
    }

    async addService(serviceData) {
        const { id, ...data } = serviceData;

        this.#validateService(data);

        const newId = this.services.length > 0
            ? Math.max(...this.services.map(s => s.id)) + 1
            : 1;

        const newService = {
            id: newId,
            ...data
        };

        this.services.push(newService);
        await this.#saveToFile();

        return newService;
    }

    async updateService(id, updatedData) {
        const index = this.services.findIndex(s => s.id === id);

        if (index === -1) return null;

        const { id: ignoredId, ...data } = updatedData;

        const updatedService = {
            ...this.services[index],
            ...data
        };

        this.#validateService(updatedService);

        this.services[index] = updatedService;
        await this.#saveToFile();

        return updatedService;
    }

    async deleteService(id) {
        const index = this.services.findIndex(s => s.id === id);

        if (index === -1) return null;

        const deletedService = this.services.splice(index, 1)[0];

        await this.#saveToFile();

        return deletedService;
    }
}

export default ServiceManager;
