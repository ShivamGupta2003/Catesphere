const db = require('../config/db');

exports.createBooking = async (req, res) => {
    const userId = req.userId; // From auth middleware
    const { service_id, event_date, guest_count } = req.body;
    console.log(event_date);

    if (!service_id || !event_date || !guest_count) {
        return res.status(400).json({ error: "All fields are required." });
    }

    try {
        const [result] = await db.execute(
            "INSERT INTO bookings (user_id, service_id, event_date, guest_count) VALUES (?, ?, ?, ?)",
            [userId, service_id, event_date, guest_count]
        );

        res.status(201).json({ message: "Booking successful!", booking_id: result.insertId });
    } catch (err) {
        console.error("Booking error:", err);
        res.status(500).json({ error: "Database error" });
    }
};

exports.myBookings = async (req, res) => {
    const userId = req.userId; // Extracted from auth middleware

    try {
        // Fetch user's bookings with minimal necessary details
        const [bookings] = await db.execute(`
            SELECT 
                b.id AS booking_id, 
                b.event_date, 
                b.guest_count, 
                b.status, 
                b.total_price, 
                b.created_at, 
                s.id AS service_id, 
                s.service_type, 
                s.event_type, 
                sp.business_name
            FROM bookings b
            JOIN services s ON b.service_id = s.id
            JOIN service_providers sp ON s.provider_id = sp.id
            WHERE b.user_id = ?
            ORDER BY b.created_at DESC
        `, [userId]);

        if (bookings.length === 0) {
            return res.status(200).json([]);
        }

        // Extract booking IDs
        const bookingIds = bookings.map(b => b.booking_id);

        let payments = [];
        if (bookingIds.length > 0) {
            // Fetch payment details if exist
            [payments] = await db.execute(`
                SELECT booking_id, amount, status, payment_mode 
                FROM payments 
                WHERE booking_id IN (${bookingIds.map(() => '?').join(',')})
            `, bookingIds);
        }

        // Map payments to their respective bookings
        const paymentMap = payments.reduce((acc, payment) => {
            acc[payment.booking_id] = payment;
            return acc;
        }, {});

        // Attach payment details and update status if paid
        const bookingsWithPayments = bookings.map(booking => {
            const payment = paymentMap[booking.booking_id] || null;
            return {
                ...booking,
                // status: payment && payment.status === "paid" ? "paid" : booking.status, // Override status if paid
                payment_amount : payment ? payment.amount : null,
                payment_status : payment ? payment.status : null,
                payment_mode : payment ? payment.payment_mode : null
            };
        });

        res.status(200).json(bookingsWithPayments);
    } catch (err) {
        console.error("Booking error:", err);
        res.status(500).json({ error: "Database error" });
    }
};
