const db = require('../config/db');


exports.initiatePayment = async (req, res) => {
    const userId = req.userId || "GUEST";
    const { amount, orderId, customerEmail, customerPhone, bookingId } = req.body;

    if (!amount || !orderId || !customerEmail || !customerPhone) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    
    res.json({
        success: true,
        paymentId: `PAY_${orderId}_${Date.now()}`,
        orderId,
        amount,
        bookingId
    });
};



exports.paymentCallback = async (req, res) => {
    const { orderId, paymentId, status, bookingId } = req.body;
    try{
        if (status === "SUCCESS") {
            console.log(bookingId);
            await db.execute(`
                    UPDATE payments 
                    SET status = 'paid', payment_id = ?, payment_mode = 'Autopay' 
                    WHERE booking_id = ?
                `,[paymentId, bookingId]);
            
            await db.execute(`
                    UPDATE bookings
                    SET status = 'confirmed'
                    WHERE id = ?
                `, [bookingId]);

            console.log("✅ Payment Successful:", orderId, paymentId);
            return res.status(200).json({ message: "Payment Success...." });
        } 
        else {
            console.log("❌ Payment Failed:", orderId);
        }
        return res.status(200).json({ message: "Payment Status Received..." });
    }
    catch (err){
        console.error(err);
        res.status(409).json({ error: err.sqlMessage });
    }   
    
};
