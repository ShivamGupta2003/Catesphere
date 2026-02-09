import { bookCatererService } from "@/lib/fetcher";
import { useState } from "react";

export default function BookNowForm({ serviceId, onClose, setSnackbarText}) {
    const [eventDate, setEventDate] = useState("");
    const [guestCount, setGuestCount] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            await bookCatererService({ service_id: serviceId, event_date: eventDate, guest_count: guestCount });
            setSnackbarText("Booking Request Sent...");
            setTimeout(() => setSnackbarText(""), 3000);
            onClose();
        }
        catch (error){
            console.log("Error:", error);
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-semibold mb-4">Book Catering Service</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="hidden" value={serviceId} />
                    
                    <label className="block">
                        <span className="text-gray-700">Event Date</span>
                        <input 
                            type="date" 
                            required 
                            className="w-full p-2 border rounded" 
                            value={eventDate} 
                            min={new Date().toISOString().split("T")[0]} // Sets min to today's date
                            onChange={(e) => setEventDate(e.target.value)}
                        />
                    </label>

                    <label className="block">
                        <span className="text-gray-700">Guest Count</span>
                        <input 
                            type="number" 
                            min="1" 
                            required 
                            className="w-full p-2 border rounded" 
                            value={guestCount} 
                            onChange={(e) => setGuestCount(e.target.value)}
                        />
                    </label>

                    <div className="flex justify-between">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-400 text-white rounded">
                            Cancel
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            Confirm Booking
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
