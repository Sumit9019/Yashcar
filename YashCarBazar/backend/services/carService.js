import { db } from '../config/firebaseAdmin.js';

const CARS_COLLECTION = 'cars';

export const addCar = async (carData) => {
    const car = {
        ...carData,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    const docRef = await db.collection(CARS_COLLECTION).add(car);
    return { id: docRef.id, ...car };
};

export const getAllCars = async (filters = {}, limit = 50) => {
    let query = db.collection(CARS_COLLECTION).orderBy('createdAt', 'desc');

    // Simple filtering
    if (filters.brand && filters.brand !== 'All') query = query.where('brand', '==', filters.brand);
    if (filters.fuelType && filters.fuelType !== 'All') query = query.where('fuelType', '==', filters.fuelType);

    // Note: Firestore requires composite indexes for multiple field filtering with range + equality.
    // We'll simplisticly apply basic filters here. Complex filtering might be done in memory if dataset is small, 
    // or proper indexes need to be created.

    const snapshot = await query.limit(limit).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getCarById = async (id) => {
    const doc = await db.collection(CARS_COLLECTION).doc(id).get();
    if (!doc.exists) return null;
    return { id: doc.id, ...doc.data() };
};

export const deleteCar = async (id) => {
    await db.collection(CARS_COLLECTION).doc(id).delete();
    return true;
};

export const updateCar = async (id, carData) => {
    const updatedData = {
        ...carData,
        updatedAt: new Date()
    };
    await db.collection(CARS_COLLECTION).doc(id).update(updatedData);
    return { id, ...updatedData };
};
