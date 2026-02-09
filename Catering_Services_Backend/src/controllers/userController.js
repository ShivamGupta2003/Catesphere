const db = require('../config/db');

// Get user profile
exports.getProfile = async (req, res) => {
    const userId = req.userId;
    
    try {
        const [rows] = await db.execute('SELECT name, email, phone_number, profile_picture, email_verified, created_at  FROM users WHERE id = ?', [userId]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};


// Update user profile
exports.updateProfile = async (req, res) => {
    const userId = req.userId;
    const { name, phone_number } = req.body;

    try {
        // Update user profile in the database
        const [result] = await db.execute('UPDATE users SET name = ?, phone_number = ? WHERE id = ?', [name, phone_number, userId]);

        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json({ message: 'Profile updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(409).json({ error: err.sqlMessage });
    }
};

// Add a new user address
exports.registerAddress = async (req, res) => {
    const { address_line_1, address_line_2, city, district, state, country, pincode, latitude, longitude } = req.body;
    const userId = req.userId; // Extracted from auth middleware

    // Validate required fields
    if (!address_line_1 || !city || !state || !pincode) {
        return res.status(400).json({ error: 'Please provide all required address details' });
    }


    try {
        // Insert new address (since multiple addresses per user are allowed)
        await db.execute(
            'INSERT INTO addresses (user_id, address_line_1, address_line_2, city, district, state, country, pincode, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [userId, address_line_1, address_line_2 || null, city, district, state, country || 'India', pincode, latitude || null, longitude || null]
        );

        res.status(201).json({ message: 'Address successfully added' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};


exports.getAddresses = async (req, res) => {
    const userId = req.userId; // Extracted from auth middleware

    try {
        // Fetch all addresses for the logged-in user
        const [addresses] = await db.execute(
            'SELECT id, address_line_1, address_line_2, city, district, state, country, pincode, latitude, longitude FROM addresses WHERE user_id = ?',
            [userId]
        );



        res.status(200).json(addresses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};
 
exports.isServiceSaved = async (req, res) => {
    const userId = req.userId; // Extracted from auth middleware
    const { service_id } = req.query;
    console.log("Service_id : " , service_id);
    console.log("User_id : " , userId);

    try {
        // Check if the service is already saved
        const [rows] = await db.execute(
            'SELECT * FROM saved_services WHERE user_id = ? AND service_id = ?', 
            [userId, service_id]
        );
        
        if (rows.length === 0) {
            return res.status(200).json({ is_saved : false });
        }
        else{
            return res.status(200).json({ is_saved : true });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.saveService = async (req, res) => {
    const userId = req.userId; // Extracted from auth middleware
    const { service_id } = req.body;
    console.log("Service_id : " , service_id);
    console.log("User_id : " , userId);

    try {
        // Check if the service is already saved
        const [rows] = await db.execute(
            'SELECT * FROM saved_services WHERE user_id = ? AND service_id = ?', 
            [userId, service_id]
        );
        
        if (rows.length === 0) {
            await db.execute(
                'INSERT INTO saved_services (user_id, service_id) VALUES (?, ?)',
                [userId, service_id]
            );
        } else {
            await db.execute(
                'DELETE FROM saved_services WHERE user_id = ? AND service_id = ?',
                [userId, service_id]
            );
        }

        res.status(200).json({ message: 'Service save status updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.getSavedServices = async (req, res) => {
    const userId = req.userId;

    try {
        // Fetch saved services for the logged-in user
        const [savedServices] = await db.execute(`
            SELECT s.*, sp.id AS provider_id, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews
            FROM saved_services ss
            JOIN services s ON ss.service_id = s.id
            JOIN service_providers sp ON s.provider_id = sp.id
            WHERE ss.user_id = ?
        `, [userId]);

        if (savedServices.length === 0) {
            return res.status(200).json([]);
        }

        // Extract service and provider IDs
        const serviceIds = savedServices.map(service => service.id);
        const providerIds = [...new Set(savedServices.map(service => service.provider_id))];

        let images = [];
        if (serviceIds.length > 0) {
            // Fetch images for the saved services
            [images] = await db.execute(`
                SELECT service_id, image_url FROM service_images WHERE service_id IN (${serviceIds.map(() => '?').join(',')})
            `, serviceIds);
        }

        let addresses = [];
        if (providerIds.length > 0) {
            // Fetch addresses for service providers
            [addresses] = await db.execute(`
                SELECT a.*, sp.id AS provider_id
                FROM addresses a
                JOIN service_providers sp ON a.user_id = sp.user_id
                WHERE sp.id IN (${providerIds.map(() => '?').join(',')})
            `, providerIds);
        }

        // Group images by service_id
        const imageMap = images.reduce((acc, { service_id, image_url }) => {
            acc[service_id] = acc[service_id] || [];
            acc[service_id].push(image_url);
            return acc;
        }, {});

        // Group addresses by provider_id
        const addressMap = addresses.reduce((acc, address) => {
            acc[address.provider_id] = acc[address.provider_id] || [];
            acc[address.provider_id].push(address);
            return acc;
        }, {});

        // Attach images and addresses to each service
        const servicesWithDetails = savedServices.map(service => ({
            ...service,
            images: imageMap[service.id] || [],
            addresses: addressMap[service.provider_id] || [],
        }));

        res.status(200).json(servicesWithDetails);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
};

