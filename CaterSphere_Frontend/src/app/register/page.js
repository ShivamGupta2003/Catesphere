"use client";
import { useEffect, useState } from "react";
import { loginUser, registerUser, verifyOtp } from "@/lib/fetcher";
import { useRouter } from "next/navigation";
import Link from "next/link";
import React from 'react'
import GoogleSignIn from "@/components/GoogleLogin";
import { CircularProgress } from "@mui/material";


export default function RegisterPage() {
    useEffect(() => {
        document.title = "Register"; // Set the title dynamically
    }, []);

    const router = useRouter();
	const [formData, setFormData] = useState({ name: "", email: "", phone_number: "", password: "", reenterPassword: "" });
	const [error, setError] = useState("");
	const [showSnackbar, setShowSnackbar] = useState(false);

    const [otpForm, setOtpForm] = useState({user_id : "", otp : ""});
    const [otpVerifyOpen, setOtpVerifyOpen] = useState(false);
    const [otpModalError, setOtpModalError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [otpSubmitting, setOtpSubmitting] = useState(false);


	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

    const handleChange2 = (e) => {
		setOtpForm({ ...otpForm, [e.target.name]: e.target.value });
	};

    const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
	
		if (formData.password !== formData.reenterPassword) {
		  setError("Passwords do not match");
		  return;
		}
		try {
            setSubmitting(true);
			const response = await registerUser(formData);
            // console.log(response);
            setOtpForm((prev) => ({...prev, user_id : response.user_id}));
            if (response.otpSent){
                setOtpVerifyOpen(true);
            }
            else{
                throw {message: "Failed to Send OTP"};
            }
		} 
        catch (error) {
			setError(error.message);
			console.log("Error Code:", error.status);
			console.log("Error Message:", error.message);
		}
        finally{
            setSubmitting(false);
        }
	};

    const handleOtpVerifySubmit = async (e) =>{
        e.preventDefault();
        try{
            setOtpSubmitting(true);
            const response = await verifyOtp(otpForm);
            // console.log("Success:", response);
			setShowSnackbar(true);
			setTimeout(() => setShowSnackbar(false), 3000);

            const responseLogin = await loginUser(formData);
			// console.log("LoginDone:" , responseLogin);
			router.replace("/");
        }
        catch (error) {
            if (error.status == 401){
                setOtpModalError("Wrong OTP");
                //setOtpForm((prev) => ({...prev, otp : ""}));
            }
            console.log("Error Code:", error.status);
			console.log("Error Message:", error.message);
        }
        finally{
            setOtpSubmitting(false);
        }
    }



    return (
        <>
            {showSnackbar && (
                <div className="fixed bottom-10 right-[10%] left-[10%] bg-green-800 w-[80%] sm:w-[30%]  text-white px-4 py-2 rounded shadow-lg">
                    Registered!
                </div>
            )}

            <div className="flex-1 flex justify-center flex-col">

                <div className="items-center justify-center content-center flex">
                    <form onSubmit={handleSubmit} className="flex flex-col w-[300px] p-5 border border-gray-300 rounded-xl bg-white  shadow-[0px_10px_20px_5px_#e5e5fe]">
                        <span className="mb-5 text-gray-700 flex self-center text-2xl">Register</span>

                        {error && <span className="self-center text-red-500 text-sm mb-3">{error}</span>}

                        <input className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                        <input className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                        <input className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="text" name="phone_number" placeholder="Phone Number" value={formData.phone_number} onChange={handleChange} required />
                        <input className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                        <input className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="password" name="reenterPassword" placeholder="Re-enter Password" value={formData.reenterPassword} onChange={handleChange} required />

                        
                        <button 

                            className="p-2 border-none rounded-md bg-blue-500 text-white text-lg transition-colors duration-300 hover:bg-blue-700" 
                            type="submit"
                            disabled={submitting}>
                                {submitting ? <CircularProgress size={18} color="white"/> : "Register"}
                        </button>

                        <div className="flex flex-row items-center mt-5 justify-center">
                        <span className="text-gray-600 text-sm inline-flex mr-2">Already Registered?</span>
                        <Link
                            // href={`/login?${urlParams.toString()}`} 
                            href="/login"
                            className="inline-flex text-blue-600 text-sm cursor-pointer underline"
                        >
                            Login
                        </Link>
                        </div>
                        <GoogleSignIn
                            setError={setError} />
                    </form>
                </div>
            </div>


            {otpVerifyOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                    <h2 className="text-xl font-semibold mb-1">Enter OTP Sent to Email:</h2>

                    {otpModalError && 
                        <span className="self-center text-center text-red-500 text-sm mb-10">{otpModalError}
                    </span>}

                    <form onSubmit={handleOtpVerifySubmit}>
                        <input 
                            onFocus={() => {setOtpModalError("")}}
                            type="text" 
                            name="otp"
                            value={otpForm.otp} 
                            onChange={handleChange2}
                            placeholder="Enter OTP"
                            className="border p-2 w-full rounded-md mb-4"
                            required
                        />

                        <input 
                            type="hidden" 
                            name="user_id" 
                            value={otpForm.user_id} 
                        />

                        <button 
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 w-full"
                            disabled={!otpForm.otp.trim() && otpSubmitting} // Disable button if OTP is empty
                        >
                            {otpSubmitting ? <CircularProgress size={18} color="white"/> : "Submit"}
                        </button>
                    </form>
                    </div>
                </div>
                )}
            
        </>
    )
}
