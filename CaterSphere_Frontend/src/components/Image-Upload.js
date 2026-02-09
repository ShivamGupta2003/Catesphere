import { useState } from "react";
import { addCatererServiceImage } from "@/lib/fetcher";

export default function UploadImageModal({ serviceId, eventType, onClose, setSnackbarText }) {
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission

        setLoading(true);
        try {
            const formData = new FormData(e.target); // Automatically captures all form fields
            await addCatererServiceImage(formData);
            setSnackbarText("Image Uploaded...");
            onClose(true); // Close modal after success
        } catch (error) {
            console.error("Upload error:", error);
            alert("Error uploading image.", error);
        } finally {
            setLoading(false);
        }
    };
    


    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-xl font-semibold mb-4">{eventType}</h2>
                
                <form onSubmit={handleSubmit}>
                    <input 
                        type="file" 
                        name="image" 
                        accept="image/*" 
                        className="mb-4 w-full border p-2"
                        required
                    />

                    <input 
                        type="hidden" 
                        name="service_id" 
                        value={serviceId} 
                    />

                    <button 
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? "Uploading..." : "Submit"}
                    </button>

                    <button 
                        type="button"
                        onClick={() => onClose(false)} 
                        className="ml-2 text-gray-600 underline"
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
}
