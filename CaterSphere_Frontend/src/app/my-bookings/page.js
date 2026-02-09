"use client";
import { dummyPaymentCallbackAPI, getAllMyBookings, sendPaymentInitiateAPI } from "@/lib/fetcher";
import { useEffect, useState } from "react";
import { Card, CardContent, CircularProgress, Typography } from "@mui/material";
import Link from "next/link";
import PageLoadLoader from "@/components/PageLoadLoader";

export default function MyBookings() {
    useEffect(() => {
        document.title = "My Bookings"; // Set the title dynamically
    }, []);


    const [services, setServices] = useState([]);
    const [refresh, setRefresh] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadServices = async () => {
            const data = await getAllMyBookings();
            // console.log(data);          
            setServices(data);
            setLoading(false);
        };
        loadServices();
    }, [refresh]);

    if (loading){
        return (
            <PageLoadLoader/>
        )
    }

    return (
        <div className="flex flex-wrap gap-7 p-4 justify-around pt-10 px-7">
            {services.length === 0 ? (
                <p className="text-center w-full">No bookings found.</p>
            ) : (
                services.map(service => 
                    <ServiceCard 
                        key={service.booking_id} 
                        service={service} 
                        refresh={refresh}
                        setRefresh={setRefresh} 
                    />)
            )}
        </div>
    );
}

function ServiceCard({ service, refresh, setRefresh }) {


    const handlePayNow = async (booking) => {
        // console.log(booking);
        if (!booking.total_price) {
            alert("Missing required details for payment");
            return;
        }
    
        try {
            const response = await sendPaymentInitiateAPI(
                {
                    amount: booking.total_price,
                    orderId: `ORDER_${booking.booking_id}_${Date.now()}`,
                    customerName: "Guest User",
                    customerEmail: "shivamjaiswal9628@gmail.com",
                    customerPhone: "9559323312",
                    bookingId : booking.booking_id
                }
            );
    
            const data = response;
            if (data.success) {
                showPaymentModal(data);
            } else {
                alert("Failed to initiate payment. Try again.");
            }
        } catch (error) {
            console.log("Payment initiation error:", error);
            alert("Error processing payment");
        }
    };
    
    const showPaymentModal = (paymentData) => {
        const modal = document.createElement("div");
        modal.id = "payment-modal";
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            display: flex; justify-content: center; align-items: center;
            background: rgba(0,0,0,0.5); z-index: 9999;
        `;
    
        modal.innerHTML = `
            <div style="background: white; padding: 20px; text-align: center; border-radius: 8px;">
                <h2>Processing Payment...</h2>
                <h6>(Payment Gateway integration)</h6>
            </div>
        `;
        document.body.appendChild(modal);
    
        setTimeout(() => {
            modal.innerHTML = `
                <div style="background: white; padding: 20px; text-align: center; border-radius: 8px;">
                    <h2 style="font-size:26px" >✅ Payment Successful</h2>
                    <p>Payment ID: ${paymentData.paymentId}</p>
                    <h6 style="font-size:16px">(Payment Gateway integration)</h6>
                    <button id="close-modal">Close</button>
                </div>
            `;
    
            // Apply styles to the button
            const closeButton = modal.querySelector("#close-modal");
            closeButton.style.cssText = `
                background-color: #007bff;
                color: white;
                border: none;
                padding: 10px 20px;
                font-size: 16px;
                border-radius: 5px;
                cursor: pointer;
                margin-top: 10px;
            `;
            closeButton.onmouseover = () => (closeButton.style.backgroundColor = "#0056b3");
            closeButton.onmouseout = () => (closeButton.style.backgroundColor = "#007bff");
    
            closeButton.onclick = () => {
                document.body.removeChild(modal);
                setRefresh(!refresh);
            };
    
            // Send success data to backend
            dummyPaymentCallbackAPI(
                {
                    orderId: paymentData.orderId,
                    paymentId: paymentData.paymentId,
                    status: "SUCCESS",
                    bookingId : paymentData.bookingId,
                }
            )
        }, 3000);
    };
    

    return (
        <Card
            style={{ boxShadow: "0px 10px 20px 5px #e5e5fe" }} 
            className="w-80 flex flex-col justify-between max-h-max">

            {/* Booking Details */}
            <CardContent>
                <Link href={`/catering/${service.service_id}`}>
                    <Typography variant="h6" style={{fontWeight:'bold'}} className="text-[#101a42]">
                        {service.event_type} | {service.service_type}
                    </Typography>
                </Link>
                <Typography variant="body2" color="textSecondary">
                    Caterer Name: {service.business_name}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Price: {service.total_price ? `₹${service.total_price}` : "Not Set"}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Guest Count: {service.guest_count}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Event Date: {new Date(service.event_date).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                    })}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                    Booking Date: {new Date(service.created_at).toLocaleString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                    })}
                </Typography>


                <div className="mt-2">
                    <Typography variant="body2" style={{fontWeight:600}}>
                        Status:  
                        <span className="text-blue-500 ml-1">
                             {service.status.charAt(0).toUpperCase() + service.status.slice(1).toLowerCase()}
                        </span>
                    </Typography>
                </div>

                {/* Payment Details (If Exists) */}
                {service.payment_amount && service.payment_status == 'paid' && (
                    <div className="mt-2">
                        <Typography variant="body2" style={{fontWeight:600}}>
                            Payment Status: 
                            <span className="text-green-500 ml-1">
                                {service.payment_status.charAt(0).toUpperCase() + service.payment_status.slice(1).toLowerCase()}
                            </span>
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            Amount Paid: ₹{service.payment_amount}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            Mode: {service.payment_mode}
                        </Typography>
                    </div>
                )}
                {service.payment_amount && service.payment_status == 'created' && (    
                    <div className="mt-5 bg-white p-4 rounded-lg shadow-md border border-gray-200 flex justify-between items-center">
                        <Typography variant="body2" color="textSecondary" className="text-lg font-medium">
                            Amount To Pay: <span className="text-green-600 font-semibold">₹{service.payment_amount}</span>
                        </Typography>
                        
                        <button
                    onClick={() => handlePayNow(service)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
                >
                    Pay Now
                </button>

                    </div>
                )}
                
                
            </CardContent>
        </Card>
    );
}