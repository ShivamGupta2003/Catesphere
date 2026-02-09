const db = require('../config/db');

// Add a review
exports.addReview = async (req, res) => {
    const userId = req.userId;
    const { service_id, rating, review_text} = req.body;

    try{
        const query = 'INSERT INTO reviews (user_id, service_id, rating, review_text) VALUES (?, ?, ?, ?)';
        
        await db.execute(query, [userId, service_id, rating, review_text])
        
        res.status(201).json({ message: 'Review successfully added' });
    }
    catch (err){
        console.error(err);
        res.status(409).json({ error: err.sqlMessage });
    }    
};

