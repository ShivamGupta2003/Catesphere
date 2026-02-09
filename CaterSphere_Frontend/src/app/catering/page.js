"use client";
import { getAllServicesOfAllProviders } from "@/lib/fetcher";
import { useEffect, useState } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import ServiceCard from "@/components/ServiceCard";
import { CircularProgress } from "@mui/material";
import PageLoadLoader from "@/components/PageLoadLoader";

export default function CatererList() {
    useEffect(() => {
        document.title = "Catering"; // Set the title dynamically
    }, []);
    const [loading, setLoading] = useState(true); // Loading state
    const [services, setServices] = useState([]);

    useEffect(() => {
        const loadServices = async () => {
            const data = await getAllServicesOfAllProviders();
            setServices(data);
            setLoading(false);
        };
        loadServices();
    }, []);

    return (
        <div className={`flex flex-wrap gap-7 p-4 justify-around pt-10 px-7 ${loading ? "flex-1" : ""}`}>
            {loading ? (
                <PageLoadLoader/>
            ) : services.length === 0 ? (
                <p className="text-center w-full">No services found.</p>
            ) : (
                services.filter((service) => service.images.length > 0).map(service => <ServiceCard key={service.id} service={service} />)
            )}
        </div>
    );
}