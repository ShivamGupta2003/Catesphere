"use client";
import UploadImageModal from "@/components/Image-Upload";
import { usePathname, useRouter } from 'next/navigation'
import { addCatererService, getCatererServices } from "@/lib/fetcher";
import { useEffect, useState } from "react";
import { CircularProgress } from "@mui/material";
import PageLoadLoader from "@/components/PageLoadLoader";

export default function AddServiceForm() {
    useEffect(() => {
        document.title = "Dashboard"; // Set the title dynamically
    }, []);
    const [formData, setFormData] = useState({
        service_type: "",
        event_type: "",
        price_range: "",
        food_tasting_available: false,
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [snackbarText, setSnackbarText] = useState("");
    const [services, setServices] = useState([]);
    const [catererDetails, setCatererDetails] = useState([]);

    const [ImageUploadModalOpen, setImageUploadModalOpen] = useState(false);
    const [imageUploadServiceId, setImageUploadServiceId] = useState("");
    const [imageUploadEventType, setImageUploadEventType] = useState("");
    const [reloadData, setReloadData] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null);

    const [loading, setLoading] = useState(true);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.log(formData);
        
        // API call to save service data
        try {
            await addCatererService(formData);
            // Close modal after submission
            setIsModalOpen(false); 
            setSnackbarText("Service Added...");
            setTimeout(() => setSnackbarText(""), 3000);
            setFormData({
                service_type: "",
                event_type: "",
                price_range: "",
                food_tasting_available: false,
            });
        } catch (error) {
            // if (true){
            //     router.push(`/login?next=${currentPath}`);
            // }
            console.log("Service add failed:", error);
        }
    };

    useEffect(() => {
        const loadServices = async () => {
            const data = await getCatererServices();
            setServices(data.services);
            setCatererDetails(data.caterer_details);
            // console.log(data);
            setLoading(false);
        };
        loadServices();
    }, [isModalOpen, reloadData]);

    const ImageUploadModalOnClose = (ok) => {
        setImageUploadModalOpen(false);
        setImageUploadEventType("");
        setImageUploadServiceId("");
        setReloadData(!reloadData);
        if (ok){
            setTimeout(() => setSnackbarText(""), 3000);
        }
        else{
            setSnackbarText("");
        }
    }

    if (loading){
        return (
            <PageLoadLoader/>
        )
    }
    
    return (
        <>  
            <div className="flex flex-1 flex-col pl-4 pr-4 mt-4 ">

                {catererDetails && catererDetails.length > 0 && (
                    <div className="mb-5 bg-white p-6 rounded-lg shadow-md border border-gray-200 w-full max-w-md mx-auto">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                            {catererDetails[0].business_name}
                        </h2>
                        <p className="text-gray-600 mb-4">{catererDetails[0].description}</p>
                        
                        <div className="flex items-center space-x-3 text-gray-700">
                            <span className="font-semibold">📞 Contact:</span>
                            <span>{catererDetails[0].contact_number}</span>
                        </div>
                    </div>
                )}


                {/* Services List */}
                {services.length > 0 ? 
                    (
                    <div>
                        {services.map((service) => (
                            <div key={service.id} className="mt-4 p-4 border border-gray-300 rounded-md bg-white shadow">
                                <h2 className="text-xl font-semibold mb-3">{service.event_type}</h2>
                                <h4>Service Type : {service.service_type}</h4>
                                <h3>Pricing : {service.price_range}</h3>
                                <h3>Food Tasting : {service.food_tasting_available ? "Yes" : "No"}</h3>
                                {service.images && (service.images.length > 1 || service.images[0] != null) && (
                                    <div className="mt-2 overflow-x-auto flex space-x-2">
                                        {service.images.map((image, index) => (
                                            <div key={index} className="flex-shrink-0">
                                                <img 
                                                    src={image} 
                                                    alt="Service"
                                                    className="w-24 h-24 object-cover rounded-md w-24 h-24 object-cover rounded-md cursor-zoom-in"
                                                    onClick={() => setSelectedImage(image)} 
                                                     />
                                            </div>
                                        ))}
                                    </div>
                                )}
                                
                                <button 
                                    onClick={() => {
                                        setImageUploadServiceId(service.id);
                                        setImageUploadEventType(service.event_type);
                                        setImageUploadModalOpen(true);
                                    }}
                                    className="bg-blue-500 text-white mt-2 px-4 py-2 rounded-md hover:bg-blue-700">
                                    Add Image
                                </button>
                            </div>
                        ))}  
                    </div>
                    )
                    : 
                    (
                        <div>
                            No Service Added
                        </div>
                    )
                }

                <button 
                    onClick={() => setIsModalOpen(true)} 
                    className="bg-blue-500 text-white px-4 py-2 mt-5 rounded-md hover:bg-blue-700">
                    Add Service
                </button>

            </div>

            {snackbarText && (
                <div className={`fixed bottom-10 right-[10%] left-[10%] bg-green-800 w-[80%] sm:w-[30%]  text-white px-4 py-2 rounded shadow-lg`}>
                    {snackbarText}
                </div>
            )}


            {isModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="p-6 max-w-md w-full bg-white shadow-lg rounded-lg text-left">
                        <h2 className="text-xl font-semibold mb-4 text-center">Add a Service</h2>

                        <form onSubmit={handleSubmit}>
                            <label className="block mb-2">Service Type</label>
                            <select name="service_type" value={formData.service_type} onChange={handleChange} required className="w-full p-2 border rounded-md">
                                <option value="">Select</option>
                                <option value="catering">Catering</option>
                                <option value="hall">Hall</option>
                                <option value="birthday_hall">Birthday Hall</option>
                                <option value="small_hall">Small Hall</option>
                                <option value="party_decoration">Party Decoration</option>
                                <option value="other">Other</option>
                            </select>

                            <label className="block mt-4 mb-2">Event Name to Display</label>
                            <input type="text" name="event_type" value={formData.event_type} onChange={handleChange} required className="w-full p-2 border rounded-md" />

                            <label className="block mt-4 mb-2">Price Range</label>
                            <input type="text" name="price_range" value={formData.price_range} onChange={handleChange} required className="w-full p-2 border rounded-md" />

                            <div className="mt-4 flex items-center">
                                <input type="checkbox" id="food_tasting_available" name="food_tasting_available" checked={formData.food_tasting_available} onChange={handleChange} className="mr-2" />
                                <label for="food_tasting_available" >Food Tasting Available</label>
                            </div>

                            <div className="flex justify-between mt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-600">
                                Cancel
                                </button>
                                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                                Add Service
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {ImageUploadModalOpen && (
                <UploadImageModal
                    serviceId={imageUploadServiceId}
                    eventType={imageUploadEventType}
                    onClose={ImageUploadModalOnClose}
                    setSnackbarText={setSnackbarText}
                />
            )}

            {/* Full-Size Image Modal */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-100 px-5"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative">
                        <img src={selectedImage} alt="Full Size" className="max-w-full max-h-[70vh] rounded-lg" />
                        <button 
                            className="absolute top-2 right-2 bg-transparent text-black px-3 py-1 rounded-md "
                            onClick={() => setSelectedImage(null)}
                        >
                            ✖
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
