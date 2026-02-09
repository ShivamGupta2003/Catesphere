"use client";
import { getAllSavedServices } from "@/lib/fetcher";
import { useEffect, useState } from "react";
import ServiceCard from "@/components/ServiceCard";
import { CircularProgress } from "@mui/material";
import PageLoadLoader from "@/components/PageLoadLoader";

export default function SavedCaterers() {
    useEffect(() => {
        document.title = "Saved Services"; // Set the title dynamically
    }, []);

    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true); // Loading state

    useEffect(() => {
        const loadServices = async () => {
            const data = await getAllSavedServices();
            setServices(data);
            setLoading(false); 
        };
        loadServices();
    }, []);

    return (
        <div className={`flex flex-wrap gap-7 p-4 justify-around pt-10 px-7 ${loading ? "flex-1" : ""}`}>
            {loading ? (
                // <div className="w-full flex justify-center items-center">
                //     <CircularProgress/> {/* Loader */}
                // </div>
                <PageLoadLoader/>
            ) : services.length === 0 ? (
                <p className="text-center w-full">No services found.</p>
            ) : (
                services.map(service => <ServiceCard key={service.id} service={service} />)
            )}
        </div>
    );
}