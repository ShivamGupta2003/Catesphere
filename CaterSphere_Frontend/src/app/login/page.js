"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { forgotPasswordSendOTP, loginUser } from "@/lib/fetcher";
import Link from "next/link";
import React from 'react'
import GoogleSignIn from "@/components/GoogleLogin";
import ForgetPasswordModal from "@/components/ForgotPasswordModal";
import { CircularProgress } from "@mui/material";

export default function LoginPage() {
	useEffect(() => {
			document.title = "Login";
	}, []);

	const router = useRouter();
	const searchParams = useSearchParams();
	const [formData, setFormData] = useState({ email: "", password: "" });
	const [error, setError] = useState("");
	const [snackbarText, setSnackbarText] = useState("");

	const [unauthorizedAccessModal, setUnauthorizedAccessModal] = useState(false);

	const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
	const [showLoadingForgotPasswordModal, setShowLoadingForgotPasswordModal] = useState(false);
	const [forgotPasswordUserId, setForgotPasswordUserId] = useState("");
	const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const UA = searchParams.get("unauthorized-access");
		if (UA == "true") {
			// console.log("Not lo");
			setUnauthorizedAccessModal(true);
		}
    }, [searchParams]);

	const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	  };

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");

		try {
			setSubmitting(true);
			const response = await loginUser(formData);
			// console.log(response);
			setSnackbarText("Logged In!")
			setTimeout(() => setSnackbarText(""), 3000);
			const nextPath = searchParams.get("next") || "/";
			router.replace(nextPath);
		} catch (error) {
			setError(error.message);
		}
		finally{
			setSubmitting(false);
		}
	};
	
	const handleForgotPasswordClick = async () => {
		// console.log(formData.email);
		if (!formData.email){
			setError("Enter Email...");
			return;
		}
		try{
			setError("");
			setShowLoadingForgotPasswordModal(true);
			setShowForgotPasswordModal(true);
			const response = await forgotPasswordSendOTP({ "email" : formData.email});
			setForgotPasswordUserId(response.user_id);
			setShowLoadingForgotPasswordModal(false);
		}
		catch (error) {
			setError(error.message);
			setShowForgotPasswordModal(false);
		}
	}


	return (
		<>
			{snackbarText && (
				<div className="fixed bottom-10 right-[10%] left-[10%] bg-green-800 w-[80%] sm:w-[30%]  text-white px-4 py-2 rounded shadow-lg">
					{snackbarText}
				</div>
			)}

			<div className="flex-1 flex justify-center flex-col">

				<div className="items-center justify-center content-center flex flex-col">
					<form onSubmit={handleSubmit} className="flex flex-col w-[300px] p-5 pt-8 border border-gray-300 rounded-xl bg-white shadow-[0px_10px_20px_5px_#e5e5fe]">
						<span className="mb-5 text-gray-700 flex self-center text-2xl">Login</span>

						{error && <span className="self-center text-red-500 text-sm mb-3">{error}</span>}

						<input onFocus={() => setError("")} className="mb-4 p-2 border border-gray-300 rounded-md text-sm" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
						<input onFocus={() => setError("")} className="mb-2 p-2 border border-gray-300 rounded-md text-sm" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />

						<button 
							type="button"
							onClick={handleForgotPasswordClick}
							className="text-left text-[13px] text-gray-500 underline mb-2"
							>
							Forgot Password?
						</button>

						<button 
							className="p-2 border-none rounded-md bg-blue-500 text-white text-lg transition-colors duration-300 hover:bg-blue-700" 
							type="submit"
							disabled={submitting}>
							{submitting ? <CircularProgress size={18} color="white"/> : "Login"}
						</button>

						<div className="flex flex-row items-center mt-5 justify-center">
							<span className="text-gray-600 text-sm inline-flex mr-2">Not Registered?</span>
							<Link 
							//href={`/register?${urlParams.toString()}`}
							href="/register"
							className="inline-flex text-blue-600 text-sm cursor-pointer underline"
							>
							Register
							</Link>
						</div>
						<GoogleSignIn 
							setError={setError} />
					</form>
					
				</div>
			</div>

			{showForgotPasswordModal && (
				<ForgetPasswordModal 
					setSnackbarText={setSnackbarText}
					setShowForgotPasswordModal={setShowForgotPasswordModal}
					forgotPasswordUserId={forgotPasswordUserId}
					showLoadingForgotPasswordModal={showLoadingForgotPasswordModal}
				/>
			)}
			

			{/* Shows when redirected to Login from a user page */}
			{unauthorizedAccessModal && (
				<div 
					className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4"
					onClick={() => setUnauthorizedAccessModal(false)} // Close when clicking outside
				>
					<div 
						className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative flex flex-col items-center"
						onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
					>
						{/* Close Button */}
						<button
							onClick={() => setUnauthorizedAccessModal(false)}
							className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl font-bold"
						>
							&times;
						</button>

						{/* Modal Content */}
						<h2 className="text-xl font-semibold text-gray-900 mb-4">Not Logged In</h2>
						
					</div>
				</div>
			)}
		</>
	)
}