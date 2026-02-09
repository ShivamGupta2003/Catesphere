const db = require('../config/db');
const upload = require("../config/multerConfig");
const cloudinary = require('../config/cloudinary');


// Register as a service provider (Caterer)
exports.registerCaterer = async (req, res) => {
    const { business_name, description, contact_number } = req.body;
    const userId = req.userId; // Extracted from auth middleware
    console.log("uid : " ,userId);

    if (!business_name || !description || !contact_number) {
        return res.status(400).json({ error: 'Please fill in all fields' });
    }
    
    try {
        // Check if user is already a service provider
        const [existingProvider] = await db.execute('SELECT * FROM service_providers WHERE user_id = ?', [userId]);
        
        if (existingProvider.length > 0) {
            return res.status(400).json({ error: 'User is already a service provider' });
        }

        // Insert new service provider
        await db.execute(
            'INSERT INTO service_providers (user_id, business_name, description,  contact_number) VALUES (?, ?, ?, ?)',
            [userId, business_name, description, contact_number]
        );

        res.status(201).json({ message: 'Successfully registered as a caterer' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

// Add a new service
exports.addService = async (req, res) => {
    const { service_type, event_type, price_range, food_tasting_available } = req.body;
    const userId = req.userId;

    try {
        // Get the service provider ID
        const [provider] = await db.execute('SELECT id FROM service_providers WHERE user_id = ?', [userId]);
        if (provider.length === 0) {
            return res.status(403).json({ error: 'User is not registered as a service provider' });
        }

        const providerId = provider[0].id;

        // Insert the service
        await db.execute(
            'INSERT INTO services (provider_id, service_type, event_type, price_range, food_tasting_available) VALUES (?, ?, ?, ?, ?)',
            [providerId, service_type, event_type, price_range, food_tasting_available]
        );

        res.status(201).json({ message: 'Service added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

// Get all services of the logged-in caterer
exports.getMyServices = async (req, res) => {
    const userId = req.userId;

    try {
        const [caterer_details] = await db.execute(
            'SELECT * FROM service_providers WHERE user_id = ?', [userId]
        );

        // Get services belonging to the caterer along with their images
        const [services] = await db.execute(
            `SELECT s.*, 
                    COALESCE(JSON_ARRAYAGG(si.image_url), JSON_ARRAY()) AS images 
             FROM services s
             JOIN service_providers sp ON s.provider_id = sp.id
             LEFT JOIN service_images si ON s.id = si.service_id
             WHERE sp.user_id = ?
             GROUP BY s.id`,
            [userId]
        );

        res.status(200).json({services, caterer_details});
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.uploadServiceImages = async (req, res) => {
    const { service_id } = req.body;
    const userId = req.userId;

    try {
        // Check if service belongs to the caterer
        const [service] = await db.execute(
            'SELECT s.id FROM services s JOIN service_providers sp ON s.provider_id = sp.id WHERE s.id = ? AND sp.user_id = ?',
            [service_id, userId]
        );

        if (service.length === 0) {
            return res.status(403).json({ error: 'Unauthorized to upload images for this service' });
        }

        if (!req.file) return res.status(400).json({ error: "No file uploaded" });

        //console.log("File received:", req.file.originalname); // Debugging

        // res.status(200).json({ message: "Image uploaded successfully" });

        const image_url = req.file.path;

        // Insert the image
        await db.execute('INSERT INTO service_images (service_id, image_url) VALUES (?, ?)', [service_id, image_url]);

        res.status(201).json({ message: 'Image uploaded successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};




// List all caterers sorted by location (closest first)
exports.listCaterers = async (req, res) => {
    const { latitude = 1, longitude = 1 } = req.query;
   
    try {
        const [caterers] = await db.execute(`
            SELECT sp.id, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews,
                   a.address_line_1, a.address_line_2, a.city, a.district, a.state, a.country, a.pincode,
                   a.latitude, a.longitude,
                   (6371 * acos(cos(radians(?)) * cos(radians(a.latitude)) * cos(radians(a.longitude) - radians(?)) + sin(radians(?)) * sin(radians(a.latitude)))) AS distance
            FROM service_providers sp
            JOIN addresses a ON sp.user_id = a.user_id
            WHERE a.latitude IS NOT NULL AND a.longitude IS NOT NULL
            ORDER BY distance ASC
        `, [latitude, longitude, latitude]);

        res.status(200).json(caterers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};


exports.getServicesByProvider = async (req, res) => {
    const { provider_id } = req.query;
    
    try {
        let query = `
            SELECT s.*, sp.business_name, sp.location, sp.contact_number
            FROM services s
            JOIN service_providers sp ON s.provider_id = sp.id
        `;
        let values = [];

        if (provider_id) {
            query += ` WHERE s.provider_id = ?`;
            values.push(provider_id);
        }

        const [services] = await db.execute(query, values);

        if (services.length === 0) {
            return res.status(404).json({ message: 'No services found' });
        }

        res.status(200).json(services);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};








// exports.getAllServicesWithProviders = async (req, res) => {
//     try {
//         const [services] = await db.execute(`
//             SELECT s.*, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews
//             FROM services s
//             JOIN service_providers sp ON s.provider_id = sp.id
//         `);

//         const serviceIds = services.map(service => service.id);

//         const [images] = await db.execute(`
//             SELECT service_id, image_url FROM service_images WHERE service_id IN (?)
//         `, [serviceIds]);

//         const imageMap = images.reduce((acc, { service_id, image_url }) => {
//             acc[service_id] = acc[service_id] || [];
//             acc[service_id].push(image_url);
//             return acc;
//         }, {});

//         const servicesWithImages = services.map(service => ({
//             ...service,
//             images: imageMap[service.id] || []
//         }));

//         res.status(200).json(servicesWithImages);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Database error" });
//     }
// };



// exports.getAllServicesWithProviders = async (req, res) => {
//     try {
//         // Fetch services with provider details
//         const [services] = await db.execute(`
//             SELECT s.*, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews
//             FROM services s
//             JOIN service_providers sp ON s.provider_id = sp.id
//         `);

//         if (services.length === 0) {
//             return res.status(200).json([]);
//         }

//         // Extract service IDs
//         const serviceIds = services.map(service => service.id);

//         let images = [];
//         if (serviceIds.length > 0) {
//             // Fetch images for the services
//             [images] = await db.execute(`
//                 SELECT service_id, image_url FROM service_images WHERE service_id IN (${serviceIds.map(() => '?').join(',')})
//             `, serviceIds);
//         }

//         // Group images by service_id
//         const imageMap = images.reduce((acc, { service_id, image_url }) => {
//             acc[service_id] = acc[service_id] || [];
//             acc[service_id].push(image_url);
//             return acc;
//         }, {});

//         // Attach images to each service
//         const servicesWithImages = services.map(service => ({
//             ...service,
//             images: imageMap[service.id] || []
//         }));

//         res.status(200).json(servicesWithImages);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Database error" });
//     }
// };


exports.getAllServicesWithProviders = async (req, res) => {
    try {
        // Fetch services with provider details
        const [services] = await db.execute(`
            SELECT s.*, sp.id AS provider_id, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews
            FROM services s
            JOIN service_providers sp ON s.provider_id = sp.id
        `);
 
        if (services.length === 0) {
            return res.status(200).json([]);
        }

        // Extract service and provider IDs
        const serviceIds = services.map(service => service.id);
        const providerIds = [...new Set(services.map(service => service.provider_id))];

        let images = [];
        if (serviceIds.length > 0) {
            // Fetch images for the services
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
        const servicesWithDetails = services.map(service => ({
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


exports.getServiceById = async (req, res) => {
    try {
        const { service_id } = req.params;

        // Fetch the specific service with provider details
        const [services] = await db.execute(`
            SELECT s.*, sp.id AS provider_id, sp.business_name, sp.description, sp.contact_number, sp.rating, sp.total_reviews
            FROM services s
            JOIN service_providers sp ON s.provider_id = sp.id
            WHERE s.id = ?
        `, [service_id]);

        if (services.length === 0) {
            return res.status(404).json({ error: "Service not found" });
        }

        const service = services[0];

        // Fetch images for the service
        const [images] = await db.execute(`
            SELECT image_url FROM service_images WHERE service_id = ?
        `, [service_id]);

        // Fetch addresses for the provider
        const [addresses] = await db.execute(`
            SELECT a.*
            FROM addresses a
            JOIN service_providers sp ON a.user_id = sp.user_id
            WHERE sp.id = ?
        `, [service.provider_id]);

        // Fetch reviews with user details
        const [reviews] = await db.execute(`
            SELECT r.id, r.rating, r.review_text, r.created_at, u.name AS user_name
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            WHERE r.service_id = ?
            ORDER BY r.created_at DESC
        `, [service_id]);

        // Attach images, addresses, and reviews to the service
        service.images = images.map(img => img.image_url);
        service.addresses = addresses;
        service.reviews = reviews;

        res.status(200).json(service);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database error" });
    }
};


exports.getProviderBookings = async (req, res) => {
    const userId = req.userId; // Extracted from auth middleware

    try {
        const [bookings] = await db.execute(`
            SELECT 
                b.id AS booking_id, 
                b.event_date, 
                b.guest_count, 
                b.status, 
                b.total_price, 
                b.created_at, 
                u.id AS user_id, 
                u.name AS user_name, 
                u.email AS user_email,
                u.phone_number AS user_phone_number,
                s.id AS service_id, 
                s.service_type, 
                s.event_type,
                p.amount AS payment_amount,
                p.status AS payment_status
            FROM bookings b
            JOIN services s ON b.service_id = s.id
            JOIN service_providers sp ON s.provider_id = sp.id
            JOIN users u ON b.user_id = u.id
            LEFT JOIN payments p ON b.id = p.booking_id  -- Check if payment exists
            WHERE sp.user_id = ?
            ORDER BY b.created_at DESC
        `, [userId]);

        res.status(200).json(bookings.length ? bookings : []);
    } catch (err) {
        console.error("Error fetching provider bookings:", err);
        res.status(500).json({ error: "Database error" });
    }
};


exports.sendPaymentRequest = async (req, res) => {
    const userId = req.userId; // Caterer UserId 

    const { booking_id, total_price, user_id, service_id } = req.body; // Booking Person UserId
    console.log(booking_id);



    try {
        // Verify if the caterer owns the service
        const [users] = await db.execute(`
            SELECT u.id
            FROM users AS u
            JOIN service_providers AS sp ON u.id = sp.user_id
            JOIN services AS s ON s.provider_id = sp.id
            WHERE s.id = ?
        `, [service_id]);

        if (users.length === 0) {
            return res.status(403).json({ error: "No Caterer Found...." });
        }

        if (users[0].id !== userId) {
            return res.status(403).json({ error: "Unauthorized, Not allowed to send payment request" });
        }

        // Generate a unique order_id (Can use Razorpay Order API or generate manually)
        const order_id = `ORDER_${booking_id}_${Date.now()}`;

        // Insert payment request into the payments table
        await db.execute(`
            INSERT INTO payments 
            (user_id, booking_id, order_id, amount, status, currency) 
            VALUES (?, ?, ?, ?, 'created', 'INR')
        `, [user_id, booking_id, order_id, total_price]);

        await db.execute(`
            UPDATE bookings SET total_price = ? WHERE id = ? 
        `, [total_price, booking_id]
        );
        return res.status(200).json({ message: "Payment request sent successfully", order_id });
    } catch (err) {
        console.error("Error sending payment request:", err);
        return res.status(500).json({ error: "Database error" });
    }
};
