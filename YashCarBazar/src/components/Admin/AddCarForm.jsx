import { useState } from 'react';
import './AddCarForm.css';

const AddCarForm = ({ onCancel, onSuccess, initialData = null, auth }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        brand: initialData?.brand || '',
        model: initialData?.model || '',
        year: initialData?.year || '',
        fuelType: initialData?.fuelType || '',
        transmission: initialData?.transmission || '',
        kmDriven: initialData?.mileage || initialData?.kmDriven || '',
        price: initialData?.price || '',
        city: initialData?.city || '',
        owners: initialData?.owners || '',
        images: initialData?.images || []
    });

    const isEditMode = !!initialData;

    const [imageFiles, setImageFiles] = useState([]);
    const [fileInputLabel, setFileInputLabel] = useState('No file chosen');

    // Dropdown options
    const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'];
    const transmissions = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];
    const owners = ['1st', '2nd', '3rd', '4th+'];

    // We can treat 'Title' as Brand or Title. 
    // Let's assume Brand is manually typed or we can provide suggestions. 
    // The screenshot shows "Title", "Model".
    // I'll stick to a text input for Title (Brand) as requested.

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files);
            setImageFiles(prev => [...prev, ...files]);

            // Update label
            if (files.length === 1) {
                setFileInputLabel(files[0].name);
            } else {
                setFileInputLabel(`${files.length} files selected`);
            }
        }
    };

    const uploadImages = async () => {
        if (imageFiles.length === 0) return [];

        const data = new FormData();
        imageFiles.forEach(file => {
            data.append('images', file);
        });

        try {
            const token = auth ? await auth.currentUser.getIdToken() : '';
            const response = await fetch('http://localhost:5000/api/upload/images', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });

            const result = await response.json();
            if (!result.success) throw new Error(result.error);

            return result.data.images; // array of { url, publicId }
        } catch (err) {
            throw new Error('Image upload failed: ' + err.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // 1. Upload Images
            let uploadedImages = [];
            if (imageFiles.length > 0) {
                uploadedImages = await uploadImages();
            }

            // 2. Submit Car Data
            const carPayload = {
                ...formData,
                year: parseInt(formData.year),
                price: parseFloat(formData.price),
                mileage: parseFloat(formData.kmDriven),
                // If isEditMode, append new images to existing ones (or replacement logic). 
                // Currently just appending new uploads to existing list.
                images: isEditMode
                    ? [...(formData.images || []), ...uploadedImages.map(img => img.url)]
                    : uploadedImages.map(img => img.url)
            };

            const url = isEditMode
                ? `http://localhost:5000/api/cars/${initialData.id}`
                : 'http://localhost:5000/api/cars';

            const method = isEditMode ? 'PUT' : 'POST';

            const token = auth ? await auth.currentUser.getIdToken() : '';
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(carPayload)
            });

            const result = await response.json();
            if (!result.success) throw new Error(result.error);

            if (onSuccess) onSuccess();
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="add-car-container">
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

            <form onSubmit={handleSubmit} className="form-content">

                {/* Row 1: Title, Model, Year */}
                <div className="form-row">
                    <div className="form-group">
                        <label>Title (Brand)</label>
                        <input
                            type="text"
                            name="brand"
                            value={formData.brand}
                            onChange={handleChange}
                            placeholder="e.g. Maruti Suzuki"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Model</label>
                        <input
                            type="text"
                            name="model"
                            value={formData.model}
                            onChange={handleChange}
                            placeholder="e.g. Swift"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Year</label>
                        <input
                            type="number"
                            name="year"
                            value={formData.year}
                            onChange={handleChange}
                            placeholder="e.g. 2021"
                            required
                        />
                    </div>
                </div>

                {/* Row 2: Fuel Type, Transmission, Kilometers Driven */}
                <div className="form-row">
                    <div className="form-group">
                        <label>Fuel Type</label>
                        <select name="fuelType" value={formData.fuelType} onChange={handleChange} required>
                            <option value="">Select Fuel Type</option>
                            {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Transmission</label>
                        <select name="transmission" value={formData.transmission} onChange={handleChange} required>
                            <option value="">Select Transmission</option>
                            {transmissions.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Kilometers Driven</label>
                        <input
                            type="number"
                            name="kmDriven"
                            value={formData.kmDriven}
                            onChange={handleChange}
                            placeholder="e.g. 50000"
                            required
                        />
                    </div>
                </div>

                {/* Row 3: Price, City, Owner */}
                <div className="form-row">
                    <div className="form-group">
                        <label>Price (₹)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="e.g. 500000"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>City</label>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="e.g. Gorakhpur"
                        />
                    </div>
                    <div className="form-group">
                        <label>Owner (1st/2nd)</label>
                        <select name="owners" value={formData.owners} onChange={handleChange} required>
                            <option value="">Select Owner</option>
                            {owners.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                    </div>
                </div>

                {/* Row 4: File Upload */}
                <div className="form-group">
                    <label>Choose Files</label>
                    <div className="file-upload-wrapper">
                        <label htmlFor="file-upload" className="file-upload-label">
                            <span className="choose-file-btn">Choose Files</span>
                            <span className="file-name-display">{fileInputLabel}</span>
                        </label>
                        <input
                            type="file"
                            id="file-upload"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            hidden
                        />
                    </div>
                    {/* Tiny previews */}
                    {imageFiles.length > 0 && (
                        <div className="image-previews-simple">
                            {imageFiles.map((f, i) => (
                                <img key={i} src={URL.createObjectURL(f)} alt="preview" className="preview-thumb" />
                            ))}
                        </div>
                    )}
                    {/* Show EXISTING images if in edit mode */}
                    {isEditMode && formData.images && formData.images.length > 0 && (
                        <div style={{ marginTop: '10px' }}>
                            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Existing Images:</p>
                            <div className="image-previews-simple">
                                {formData.images.map((img, i) => (
                                    <img key={i} src={img} alt="existing" className="preview-thumb" style={{ border: '1px solid #2563eb' }} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Submit Button */}
                <div className="submit-btn-wrapper">
                    <button type="submit" className="btn-submit-car" disabled={loading}>
                        {loading ? (isEditMode ? 'Updating...' : 'Adding...') : (isEditMode ? 'Update Car' : 'Add Car')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddCarForm;
