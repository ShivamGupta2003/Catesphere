"use client";
import { addReview, getAuthToken, getIsServiceSaved, getServiceById, saveService } from "@/lib/fetcher";
import React, { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Carousel styles
import { Card, CardContent, Typography, Rating, Avatar } from "@mui/material";
import { useParams } from "next/navigation";
import { IconButton } from "@mui/material";
import { Bookmark, BookmarkBorder } from "@mui/icons-material";
import BookNowForm from "@/components/BookNowForm";
import PageLoadLoader from "@/components/PageLoadLoader";


export default function CateringIdService({}) {
    const params = useParams();
    const [serviceId, setServiceId] = useState(null);
    const authToken = getAuthToken();
    //console.log(authToken);
    const [service, setService] = useState(null);
    const [snackbarText, setSnackbarText] = useState("");
    const [addReviewFormData, setAddReviewFormData] = useState({ service_id : "", rating : "", review_text : ""});
    const [refresh, setRefresh] = useState(true);
    const [isSaved, setIsSaved] = useState(false);

    const [bookNowFormOpen, setBookNowFormOpen] = useState(false);


    useEffect(() => {
        if (params?.service_id) {
            setServiceId(params.service_id);
        }
    }, [params]);


    useEffect(() => {
        const checkIsServiceSaved = async () => {
            try {
                const data = await getIsServiceSaved(serviceId);
                //console.log(data);
                setIsSaved(data.is_saved);
            }
            catch (error){
                console.log("Error Checking for Saved Service:", error);
            }
        }
        const loadService = async () => {
            try {
                const data = await getServiceById(serviceId);
                setService(data);
                setAddReviewFormData((p) => ({...p, service_id : serviceId}));
                
            } catch (error) {
                console.log("Error fetching service:", error);
            }
        };
        if (serviceId) {
            loadService();
        }
        if (authToken && serviceId) { 
            checkIsServiceSaved();
        }
    }, [serviceId, refresh]);

    
    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddReviewFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle rating change
    const handleRatingChange = (_, newValue) => {
        setAddReviewFormData((prev) => ({
            ...prev,
            rating: newValue,
        }));
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        try {
            await addReview(addReviewFormData);
            setSnackbarText("Review Added...");
            setTimeout(() => setSnackbarText(""), 3000);
            setRefresh(!refresh);
            setAddReviewFormData({ service_id: "", rating: 0, review_text: "" });
        } catch (error) {
            console.log("Adding Review failed:", error);
        }
    }

    const handleSaveCatererService = async () => {
        try {
            await saveService({ service_id: serviceId });
            if (isSaved){
                setSnackbarText("Unsaved"); 
            }
            else{
                setSnackbarText("Saved"); 
            }
            setIsSaved(!isSaved);
            setTimeout(() => setSnackbarText(""), 1500);
        } catch (error) {
            console.log("Error:", error);
        }
    };


    if (!service) return <PageLoadLoader/>;

    return (
        <>
        <div className="max-w-4xl mx-auto p-6">
            {/* Image Carousel */}
            <Carousel showThumbs={false} infiniteLoop autoPlay>
                {service.images.length > 0 ? (
                    service.images.map((img, index) => (
                        <div key={index}>
                            <img
                                src={img}
                                alt={`Service Image ${index + 1}`}
                                className="w-full h-96 object-cover rounded-xl shadow-[0px_10px_20px_5px_#e5e5fe]"
                            />
                        </div>
                    ))
                ) : (
                    <div>
                        <img
                            src="/no-image.png"
                            alt="No Image"
                            className="w-full h-96 object-cover rounded-xl shadow-lg"
                        />
                    </div>
                )}
            </Carousel>

            {/* Service Details */}
            <div className="relative mt-6 p-6 bg-white shadow-[0px_10px_20px_5px_#e5e5fe] rounded-lg">
                {/* Save Button */}
                {authToken && (
                    <IconButton
                        style={{position:'absolute'}}
                        className="absolute bottom-4 right-4 bg-gray-100 hover:bg-gray-200 shadow-md"
                        onClick={handleSaveCatererService}
                    >
                        {isSaved ? <Bookmark className="text-blue-500" /> : <BookmarkBorder />}
                    </IconButton>
                )}

                <Typography variant="h4" style={{fontWeight:'bold'}} className="text-gray-800">
                    {service.event_type}
                </Typography>
                <Typography variant="subtitle1" className="text-gray-600">
                    - {service.business_name} | {service.description}
                </Typography>
                <Typography variant="body1" style={{fontWeight:600}} className="mt-3">
                    Price Range: {service.price_range}
                </Typography>
                <Typography variant="body1">
                    Contact: {service.contact_number}
                </Typography>
                <Typography variant="body1" className="mt-1">
                    Food Tasting Available:{" "}
                    <span className="font-bold">{service.food_tasting_available ? "Yes" : "No"}</span>
                </Typography>

                {authToken && (
                    <button
                        className="mt-5 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-transform transform hover:scale-105"
                        onClick={() => setBookNowFormOpen(true)}
                        >
                        Book Now
                    </button>
                )}
            </div>


            {/* Address Section */}
            <div className="mt-6 p-6 bg-gray-100 rounded-lg shadow-[0px_10px_20px_5px_#e5e5fe]">
                <Typography variant="h5" style={{fontWeight:600}}>Available Locations</Typography>
                <ul className="list-disc pl-5 mt-2">
                    {service.addresses.length > 0 ? (
                        service.addresses.map((address, index) => (
                            <li key={index} className="text-gray-700">
                                {address.city}, {address.state} - {address.pincode}
                            </li>
                        ))
                    ) : (
                        <li className="text-gray-500">No addresses available</li>
                    )}
                </ul>
            </div>

            {/* Reviews Section */}
            <div className="mt-6">
                <Typography variant="h5" style={{fontWeight:600}}>Customer Reviews</Typography>
                {service.reviews.length > 0 ? (
                    service.reviews.map((review, index) => (
                        <Card key={index} className="mt-2 pl-4 pr-4 shadow-md">
                            <CardContent>
                                <div className="flex items-center gap-3">
                                    <Avatar>{review.user_name.charAt(0)}</Avatar>
                                    <Typography variant="h6" style={{fontWeight:600}}>
                                        {review.user_name}
                                    </Typography>
                                </div>
                                <Rating value={review.rating} readOnly className="mt-1" />
                                <Typography variant="body2" className="mt-2 text-gray-700">
                                    {review.review_text}
                                </Typography>
                                <Typography variant="caption" className="text-gray-500">
                                    {new Date(review.created_at).toLocaleDateString()}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Typography className="mt-3 text-gray-500">No reviews yet.</Typography>
                )}
            </div>

            {/* Add a review */}
            {authToken && (
            <div className="mt-6 p-6 bg-white shadow-[0px_10px_20px_5px_#e5e5fe] rounded-lg">
                <Typography variant="h5" style={{fontWeight:600, marginBottom:"16px"}}>Leave a Review</Typography>
                <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
                    <input type="hidden" name="service_id" value={serviceId} />

                    <div>
                        <Typography variant="subtitle1" style={{marginBottom:"4px"}}>Rating</Typography>
                        <Rating
                            name="rating"
                            value={addReviewFormData.rating}
                            onChange={handleRatingChange}
                            precision={1}
                            required
                        />
                    </div>

                    <div>
                        <Typography variant="subtitle1" style={{marginBottom:"4px"}}>Your Review</Typography>
                        <textarea
                            name="review_text"
                            value={addReviewFormData.review_text}
                            onChange={handleChange}
                            placeholder="Write your review..."
                            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows="4"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold transition duration-200">
                        Submit Review
                    </button>
                </form>
            </div>
            )}
        </div>
        
        {snackbarText && (
            <div className={`fixed bottom-10 right-[10%] left-[10%] bg-green-800 w-[80%] sm:w-[30%]  text-white px-4 py-2 rounded shadow-lg`}>
                {snackbarText}
            </div>
        )}


        {bookNowFormOpen && 
            <BookNowForm
                serviceId={serviceId}
                onClose={() => setBookNowFormOpen(false)}
                setSnackbarText={setSnackbarText} />
        }
        </>
    );
}