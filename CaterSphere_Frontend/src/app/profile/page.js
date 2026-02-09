"use client"
import { useState, useEffect } from "react";

import Image from "next/image";
import { addUserAddress, getIsServiceProvider, getUserAddresses, getUserProfile, registerServiceProvider, setIsServiceProviderApi, updateUserProfile } from "@/lib/fetcher";
import { CircularProgress } from "@mui/material";
import PageLoadLoader from "@/components/PageLoadLoader";


export default function Profile() {
    useEffect(() => {
        document.title = "Profile"; // Set the title dynamically
    }, []);

    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);
    const [user, setUser] = useState(null);
    const [addresses, setAddresses] = useState(false);
    const [editProfile, setEditProfile] = useState(false);
    const [addAddress, setAddAddress] = useState(false);
    const [profileForm, setProfileForm] = useState({ name: "", email: "", phone_number: "" });
    const [addressForm, setAddressForm] = useState({ address_line_1: "", address_line_2: "", city: "", district: "", state: "", country: "India", pincode: "" });

    const [registerAsServiceProviderModal, setRegisterAsServiceProviderModal] = useState(false);
    const [providerForm, setProviderForm] = useState({ business_name: "", description: "", contact_number: "" });
    const [isServiceProvider, setIsServiceProvider] = useState(false);
    const [snackbarText, setSnackbarText] = useState("");
    const [error, setError] = useState(null);

    useEffect(() => {
        setMounted(true);
    }, []);


    useEffect(() => {
        async function fetchData() {
            try {
                const profileData = await getUserProfile();
                // console.log(profileData);
                setUser(profileData);
                setProfileForm(profileData);
                const addressData = await getUserAddresses();
                // console.log(addAddress);
                setAddresses(addressData); // ✅ Fixed incorrect setAddresses update
                setLoading(false);
            } catch (error) {
                console.log("Error fetching data:", error);
            }
        }
        fetchData();
    }, []);

    useEffect(() => {
        async function fetchProviderStatus() {
            const status = await getIsServiceProvider(); // ✅ Ensured async operation is awaited
            setIsServiceProvider(status);
        }
        fetchProviderStatus();
    }, []);


    const handleProfileUpdate = async () => {
        try {
            await updateUserProfile(profileForm);
            setUser(profileForm);
            setEditProfile(false);
            setSnackbarText("Profile Updated...");
            setTimeout(() => setSnackbarText(""), 3000);
        } catch (error) {
            setError(error.message);
            console.log("Profile update failed:", error);
        }
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        try {
            await addUserAddress(addressForm);
            setAddresses([...addresses, addressForm]);
            setAddAddress(false);
            setSnackbarText("Address Added...");
            setTimeout(() => setSnackbarText(""), 3000);
        } catch (error) {
            console.log("Adding address failed:", error);
        }
    };

    const handleRegisterProvider = async () => {
        try {
            // console.log(providerForm);
            await registerServiceProvider(providerForm);
            setIsServiceProviderApi();
            setRegisterAsServiceProviderModal(false);
            setIsServiceProvider(true);
            window.location.reload();
        } catch (error) {
            console.log("Registration failed:", error);
        }
    };

    if (!mounted) return null;

    if (loading){
        return (
            <PageLoadLoader/>
        )
    }

    return (
    <>
        <div className="flex flex-1 flex-col"> 
            <time datetime="2016-10-25" suppressHydrationWarning />  
            {snackbarText && (
                <div className={`fixed bottom-10 right-[10%] left-[10%] bg-green-800 w-[80%] sm:w-[30%]  text-white px-4 py-2 rounded shadow-lg`}>
                    {snackbarText}
                </div>
		    )}

            {error && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-lg font-bold mb-2 text-red-600">Error</h2>
                        <p>{error}</p>
                        <button onClick={() => setError(null)} className="bg-gray-500 text-white px-4 py-2 rounded mt-4">
                            Close
                        </button>
                    </div>
                </div>
            )}


            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-4 text-center text-[36px]">Profile</h1>

                {/* User Profile Card */}
                {user && (
                    <div className="bg-white shadow-md rounded-lg p-6 flex flex-col sm:flex-row items-center">
                        
                        {/*
                        <Image src={user.profile_picture || "/default-avatar.png"} alt="Profile" width={80} height={80} className="rounded-full" />
                        */}
                        
                        <div className="ml-4 flex-1">
                            <p className="text-lg font-semibold">{user.name}</p>
                            <p className="text-gray-600">{user.email}</p>
                            <p className="text-gray-600">{user.phone_number}</p>
                            <p className={`text-sm ${user.email_verified ? "text-green-500" : "text-red-500"}`}>
                                {user.email_verified ? "Email Verified" : "Email Not Verified"}
                            </p>
                        </div>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded mt-4 sm:mt-0" onClick={() => setEditProfile(true)}>
                            Edit Profile
                        </button>
                    </div>
                )}


                {/* Addresses Section */}
                {addresses &&
                    <div className="mt-6">
                        <h2 className="text-xl font-bold mb-2">Saved Addresses</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {addresses.map((address, index) => (
                                <div key={index} className="p-4 bg-gray-100 rounded-lg">
                                    <p className="font-semibold">{address.address_line_1}, {address.address_line_2}</p>
                                    <p>{address.city}, {address.district}, {address.state}</p>
                                    <p>{address.country} - {address.pincode}</p>
                                </div>
                            ))}
                            <button className="p-4 bg-blue-500 text-white rounded-lg flex items-center justify-center" onClick={() => setAddAddress(true)}>
                                + Add Address
                            </button>
                        </div>
                    </div>
                }

                {/* Register as Service Provider Button */}
                {user && !isServiceProvider && (
                    <div className="justify-center flex tems-center">
                        <button
                            className="bg-gray-500 text-white px-4 py-2 rounded mt-4 align-center self-center"
                            onClick={() => setRegisterAsServiceProviderModal(true)}>
                            Register as Service Provider
                        </button>
                    </div>
                )}

                {/* Saved Service Providers */}
                {/* <div className="mt-6">
                    <h2 className="text-xl font-bold mb-2">Saved Service Providers</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                    </div>
                </div> */}


                
            </div>
        </div>

        {/* Edit Profile Modal */}
        {editProfile && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <h2 className="text-lg font-bold mb-4">Edit Profile</h2>
                    <input type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} placeholder="Name" className="w-full p-2 border rounded mb-2" />
                    <input type="text" value={profileForm.phone_number} onChange={(e) => setProfileForm({ ...profileForm, phone_number: e.target.value })} placeholder="Phone" className="w-full p-2 border rounded mb-2" />
                    <div className="flex justify-end">
                        <button className="bg-gray-500 text-white px-4 py-2 rounded mr-2" onClick={() => setEditProfile(false)}>Cancel</button>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleProfileUpdate}>Save</button>
                    </div>
                </div>
            </div>
        )}

        {/* Add Address Modal */}
        {addAddress && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <form onSubmit={handleAddAddress}>
                        <h2 className="text-lg font-bold mb-4">Add Address</h2>
                        <input type="text" value={addressForm.address_line_1} onChange={(e) => setAddressForm({ ...addressForm, address_line_1: e.target.value })} placeholder="Address Line 1" className="w-full p-2 border rounded mb-2" required={true} />
                        <input type="text" value={addressForm.address_line_2} onChange={(e) => setAddressForm({ ...addressForm, address_line_2: e.target.value })} placeholder="Address Line 2" className="w-full p-2 border rounded mb-2" />
                        <input type="text" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} placeholder="City" className="w-full p-2 border rounded mb-2" required={true} />
                        <input type="text" value={addressForm.district} onChange={(e) => setAddressForm({ ...addressForm, district: e.target.value })} placeholder="District" className="w-full p-2 border rounded mb-2" />
                        <input type="text" value={addressForm.state} onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })} placeholder="State" className="w-full p-2 border rounded mb-2" required={true} />
                        <input type="text" value={addressForm.country} onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })} placeholder="Country" className="w-full p-2 border rounded mb-2" required={true} />
                        <input type="text" value={addressForm.pincode} onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })} placeholder="Pincode" className="w-full p-2 border rounded mb-2" required={true} />
                        <div className="flex justify-end">
                            <button className="bg-gray-500 text-white px-4 py-2 rounded mr-2" onClick={() => setAddAddress(false)}>Cancel</button>
                            <button className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Service Provider Register Modal */}
        {!isServiceProvider && registerAsServiceProviderModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <h2 className="text-lg font-bold mb-4">Register as Service Provider</h2>
                    <input
                        type="text"
                        value={providerForm.business_name}
                        onChange={(e) => setProviderForm({ ...providerForm, business_name: e.target.value })}
                        placeholder="Business Name"
                        className="w-full p-2 border rounded mb-2"
                    />
                    <textarea
                        value={providerForm.description}
                        onChange={(e) => setProviderForm({ ...providerForm, description: e.target.value })}
                        placeholder="Description"
                        className="w-full p-2 border rounded mb-2"
                    />
                    <input
                        type="text"
                        value={providerForm.contact_number}
                        onChange={(e) => setProviderForm({ ...providerForm, contact_number: e.target.value })}
                        placeholder="Contact Number"
                        className="w-full p-2 border rounded mb-2"
                    />
                    <div className="flex justify-end">
                        <button className="bg-gray-500 text-white px-4 py-2 rounded mr-2" onClick={() => setRegisterAsServiceProviderModal(false)}>
                            Cancel
                        </button>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleRegisterProvider}>
                            Register
                        </button>
                    </div>
                </div>
            </div>
            )
        }

    </>
    );
}
