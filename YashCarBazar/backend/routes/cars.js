import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { addCar, getAllCars, getCarById, deleteCar, updateCar } from '../services/carService.js';

const router = express.Router();

// GET all cars
router.get('/', async (req, res) => {
    try {
        const filters = {
            brand: req.query.brand,
            fuelType: req.query.fuelType
        };
        const cars = await getAllCars(filters);
        res.json({ success: true, data: { cars } });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// GET car by ID
router.get('/:id', async (req, res) => {
    try {
        const car = await getCarById(req.params.id);
        if (!car) return res.status(404).json({ success: false, error: 'Car not found' });
        res.json({ success: true, data: car });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// POST new car (Protected)
router.post('/', authenticate, async (req, res) => {
    try {
        const carData = {
            brand: req.body.brand,
            model: req.body.model,
            variant: req.body.variant || '',
            year: parseInt(req.body.year),
            price: parseFloat(req.body.price),
            mileage: parseFloat(req.body.mileage || 0),
            fuelType: req.body.fuelType || '',
            transmission: req.body.transmission || '',
            owners: req.body.owners || '',
            color: req.body.color || '',
            city: req.body.city || '',
            description: req.body.description || '',
            images: req.body.images || []
        };

        const newCar = await addCar(carData);
        res.status(201).json({ success: true, data: newCar });
    } catch (error) {
        console.error('Add Car Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// DELETE car (Protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        await deleteCar(req.params.id);
        res.json({ success: true, message: 'Car deleted' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// PUT update car (Protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const carData = {
            brand: req.body.brand,
            model: req.body.model,
            variant: req.body.variant || '',
            year: parseInt(req.body.year),
            price: parseFloat(req.body.price),
            mileage: parseFloat(req.body.mileage || 0),
            fuelType: req.body.fuelType || '',
            transmission: req.body.transmission || '',
            owners: req.body.owners || '',
            color: req.body.color || '',
            city: req.body.city || '',
            description: req.body.description || '',
            images: req.body.images || []
        };

        const updatedCar = await updateCar(req.params.id, carData);
        res.json({ success: true, data: updatedCar });
    } catch (error) {
        console.error('Update Car Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
