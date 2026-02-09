"use client";
import { getCatererServicesBookingRequests, sendPaymentRequestAPI } from "@/lib/fetcher";
import React, { useEffect, useState } from "react";

export default function BookingRequest() {
    useEffect(() => {
        document.title = "Booking Requests"; // Set the title dynamically
    }, []);

    
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [prices, setPrices] = useState({});
    const [refresh, setRefresh] = useState(false) // Stores entered prices


    useEffect(() => {
        const fetchBookingRequests = async () => {
            try {
                const data = await getCatererServicesBookingRequests();
                // console.log(data);
                setBookings(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchBookingRequests();
    }, [refresh]);

    const sendPaymentRequest = async (bookingId, userId, serviceId) => {
        const price = prices[bookingId];
        // console.log("Price : ", price);
        if (!price || price <= 0) return;

        try {
            const response = await sendPaymentRequestAPI(
                { 
                    booking_id: bookingId, 
                    total_price: price, 
                    user_id : userId,
                    service_id : serviceId,
                });
            // console.log(response.message);
            setRefresh(!refresh);
            alert("Payment request sent successfully!");
        } catch (err) {
        alert("Error: " + err.message);
        }
    };


  return (
        <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Booking Requests</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {bookings.length === 0 && !loading && <p>No booking requests.</p>}

        {bookings.map((booking) => (
            <div key={booking.booking_id} className="border p-4 mb-4 rounded shadow">
            <h3 className="text-lg font-semibold">Booking Details</h3>
            <p><strong>Name:</strong> {booking.user_name}</p>
            <p><strong>Phone Number:</strong> {booking.user_phone_number}</p>
            <p><strong>Email:</strong> {booking.user_email}</p>
            <p><strong>Event Date:</strong> {booking.event_date}</p>
            <p><strong>Guest Count:</strong> {booking.guest_count}</p>
            <p><strong>Status:</strong> {booking.status}</p>
            
            <p className="mt-2">
                <strong>Service Booked:</strong>{" "}
                <a 
                href={`/catering/${booking.service_id}`} 
                className="text-blue-500 underline"
                target="_blank"
                rel="noopener noreferrer"
                >
                {booking.service_type} - {booking.event_type}
                </a>
            </p>

            {!booking.payment_status ? (
                <div className="mt-2">
                <input
                    type="number"
                    placeholder="Enter total price"
                    className="border p-2 rounded mr-2"
                    value={prices[booking.booking_id] || ""}
                    onChange={(e) => setPrices({ ...prices, [booking.booking_id]: e.target.value })}
                />
                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                    onClick={() => 
                        sendPaymentRequest(booking.booking_id, booking.user_id, booking.service_id)}
                >
                    Send Payment Request
                </button>
                </div>
            )
            :
            (
                <div>
                    Amount : {booking.payment_amount}
                </div>
            )
            }
            </div>
        ))}
        </div>
  );
}
