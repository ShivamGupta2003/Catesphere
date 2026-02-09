const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const nodemailer = require("nodemailer");
const db = require('../config/db'); // Ensure this uses `pool.promise()`
const { OAuth2Client } = require("google-auth-library");

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'; // Store in .env

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Generate OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

async function sendOtpAPI(email, otp, name, purpose) {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL, // Your Gmail
            pass: process.env.EMAIL_PASSWORD,   // Generate an App Password
        },
    });

    const mailOptions = {
        from:  `"CaterSphere" ${process.env.EMAIL}`,
        to: email,
        subject: purpose,
        text: `Dear User,

        Your One-Time Password (OTP) for verification is: ${otp}. 
        
        This OTP is valid for 10 minutes. Please do not share it with anyone for security reasons.
        
        If you did not request this verification, please ignore this email.
        
        Best regards,  
        CaterSphere Support`,
        html: `<p>Dear ${name},</p>
                <p>Your One-Time Password (OTP) for verification is: <strong>${otp}</strong>.</p>
                <p>This OTP is valid for <strong>10 minutes</strong>. Please keep it confidential and do not share it with anyone.</p>
                <p>If you did not request this verification, please ignore this email.</p>
                <p>Best regards,<br><strong>CaterSphere Support</strong></p>`
    
        // text: `Your OTP code is: ${otp} `,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log("OTP sent successfully");
    } catch (error) {
        console.error("Error sending OTP:", error);
    }
}


const sendOtpAndSave = async (userId, email, name, purpose) => {
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await sendOtpAPI(email, otp, name, purpose);
    await db.execute("INSERT INTO otp_verifications (user_id, otp, otp_expires) VALUES (?, ?, ?)", [userId, otp, otpExpires]);
}

// ========================== REGISTER USER ==========================
exports.register = async (req, res) => {
    try {
        const { phone_number, name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'SELECT * FROM users WHERE email = ?';
        const [users] = await db.query(query, [email]);

        if (users.length > 0) {
            const user = users[0];
            if (user.email_verified){
                return res.status(401).json({ error: 'Account Exist, Kindly Login' });
            }
            else{
                await db.query("DELETE FROM users WHERE email = ?", [email]);
            }
        }

        
        const query2 = 'INSERT INTO users (phone_number, name, email, password_hash) VALUES (?, ?, ?, ?)';
        const [result] = await db.query(query2, [phone_number, name, email, hashedPassword]);

        await sendOtpAndSave(result.insertId, email, name, "Registration OTP");

        //console.log("User registered successfully:", result);
        return res.status(201).json({ message: 'User registered successfully!', user_id: result.insertId, otpSent : true });
    } 
    catch (err) {
        // console.error("Database error:", err);
        console.log(err);
        console.error(err.sqlMessage);
        return res.status(409).json({ error : err.sqlMessage, err : err });
    }
};

// ========================== VERIFY OTP FOR USER ==========================
exports.verifyOTP = async (req, res) => {
    try {
        const { user_id, otp } = req.body;
        console.log("User ID:", user_id, "Entered OTP:", otp);

        // Fetch the latest OTP for the user
        if (!user_id) {
            return res.status(400).json({ error: "User ID is required." });
        }

        const [rows] = await db.execute(
            "SELECT otp, otp_expires FROM otp_verifications WHERE user_id = ? ORDER BY otp_expires DESC LIMIT 1",
            [user_id]
        );
        console.log("OTP Query Result:", rows);

        if (rows.length === 0) {
            return res.status(400).json({ error: "No OTP found for this user." });
        }
        const { otp: storedOtp, otp_expires } = rows[0];
        // Check if OTP matches and is not expired
        if (storedOtp.toString() !== otp.toString()) {
            return res.status(401).json({ error: "Invalid OTP." });
        }
        if (new Date(otp_expires).getTime() < Date.now()) {
            return res.status(401).json({ error: "OTP expired." });
        }
        // Mark the user as verified
        await db.execute(
            "UPDATE users SET email_verified = true WHERE id = ?",
            [user_id]
        );
        // Delete used OTP
        await db.execute("DELETE FROM otp_verifications WHERE user_id = ?", [user_id]);
        return res.status(200).json({ message: "OTP verified successfully!" });
    }
    catch (err) {
        console.log(err);
        console.error(err.sqlMessage);
        return res.status(500).json({ error: "Internal server error" });
    }
};




// ========================== LOGIN USER ==========================
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Fetch user by email
        // console.log(email);
        const query = 'SELECT * FROM users WHERE email = ?';
        const [users] = await db.query(query, [email]);
        // console.log(users);

        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid Email' });
        }

        const user = users[0];
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!user.email_verified){
            return res.status(401).json({ error: "Invalid Email" });
        }

        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid password' });
        }

        // Generate JWT token
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' });

        const query2 = 'SELECT * FROM service_providers WHERE user_id = ?';
        const [service_providers] = await db.query(query2, [users[0].id]);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // Only true in production (HTTPS)
            sameSite: "None", // Required for third-party cookies
          });

        return res.status(200).json({ message: 'Login successful', token, isServiceProvider: service_providers.length > 0 });

    } catch (err) {
        console.error("Database errorrr:", err.sqlMessage);
        return res.status(409).json({ error: err.message });
    }
};

// ========================== GOOGLE LOGIN ==========================
exports.googleLogin = async (req, res) => {
    try {
        const { credential } = req.body;
        if (!credential) return res.status(400).json({ error: "No token provided" });

        // Verify Google ID Token
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const { email, name, picture, sub: googleId } = ticket.getPayload();


        // Check if user exists
        let [users] = await db.execute("SELECT * FROM users WHERE google_id = ?", [googleId]);
        let user = users[0];

        if (!user) {
            let [users2] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
            user = users2[0];
        
            if (user) {
                // Update existing manual user to link Google ID, verify email, and update profile picture if missing
                await db.execute(
                    "UPDATE users SET google_id = ?, auth_provider = 'google', email_verified = true, profile_picture = COALESCE(NULLIF(profile_picture, ''), ?) WHERE id = ?",
                    [googleId, picture, user.id]
                );
                user.google_id = googleId;
                user.auth_provider = "google";
                user.email_verified = true;
                user.profile_picture = user.profile_picture || picture;
            }
        }

        if (!user) {
            // Insert new Google user
            await db.execute(
                "INSERT INTO users (google_id, name, email, profile_picture, auth_provider, email_verified) VALUES (?, ?, ?, ?, 'google', true)",
                [googleId, name, email, picture]
            );

            // Fetch new user
            [users] = await db.execute("SELECT * FROM users WHERE google_id = ?", [googleId]);
            user = users[0];
        }

        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '30d' });

        const query2 = 'SELECT * FROM service_providers WHERE user_id = ?';
        const [service_providers] = await db.query(query2, [user.id]);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // Only true in production (HTTPS)
            sameSite: "None", // Required for third-party cookies
          });

        return res.status(200).json({ message: 'Google login successful', token, isServiceProvider: service_providers.length > 0  });

    } catch (err) {
        console.error("Google Login Error:", err);
        return res.status(401).json({ error: 'Invalid Google token' });
    }
};


exports.forgotPasswordSendOTP = async (req, res) => {
    const { email } = req.body;
    try{
        const [rows] = await db.execute(`SELECT * FROM users WHERE email = ?`, [email]);
        if (rows.length === 0) {
            return res.status(400).json({ error: "User not found!" });
        }
        const {id, name} = rows[0];
        await sendOtpAndSave(id, email, name, "Forgot Password");
        return res.status(200).json({ message: "OTP Sent successfully!", user_id : id  });
    }
    catch (err) {
        console.log(err);
        console.error(err.sqlMessage);
        return res.status(500).json({ error: "Internal server error" });
    }
}

exports.forgotPasswordVerifyOTPChangePassword = async (req, res) => {

    try{
        const { user_id, otp, password } = req.body;
        console.log("user_id : " , user_id);
        console.log("otp : " , otp);
        console.log("password : " , password);

        // Fetch the latest OTP for the user
        if (!user_id) {
            return res.status(400).json({ error: "User ID is required." });
        }


        const [rows] = await db.execute(
            "SELECT otp, otp_expires FROM otp_verifications WHERE user_id = ? ORDER BY otp_expires DESC LIMIT 1",
            [user_id]
        );

        if (rows.length === 0) {
            return res.status(400).json({ error: "No OTP found for this user." });
        }
        const { otp: storedOtp, otp_expires } = rows[0];
        // Check if OTP matches and is not expired
        if (storedOtp.toString() !== otp.toString()) {
            return res.status(401).json({ error: "Invalid OTP." });
        }
        if (new Date(otp_expires).getTime() < Date.now()) {
            return res.status(401).json({ error: "OTP expired." });
        }
        // Mark the user as verified

        const hashedPassword = await bcrypt.hash(password, 10);
    
        await db.execute(
            "UPDATE users SET password_hash = ? WHERE id = ?",
            [hashedPassword, user_id]
        );
        // Delete used OTP
        await db.execute("DELETE FROM otp_verifications WHERE user_id = ?", [user_id]);

        return res.status(200).json({ message: "Password Changed successfully!" });
    }

    catch (err) {
        console.log(err);
        console.error(err.sqlMessage);
        return res.status(500).json({ error: "Internal server error" });
    }
}
