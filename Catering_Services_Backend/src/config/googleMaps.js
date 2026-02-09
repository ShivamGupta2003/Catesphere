const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const googleMapsAPI = axios.create({
    baseURL: 'https://maps.googleapis.com/maps/api',
    params: {
        key: process.env.GOOGLE_MAPS_API_KEY
    }
});

module.exports = googleMapsAPI;
