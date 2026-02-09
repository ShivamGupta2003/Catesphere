import { forgotPasswordVerifyOTPChangePassword } from "@/lib/fetcher";
import { CircularProgress } from "@mui/material";
import { useState } from "react";

export default function ForgetPasswordModal({ setSnackbarText, setShowForgotPasswordModal, forgotPasswordUserId, showLoadingForgotPasswordModal  }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission

        const user_id = e.target.user_id.value;
        const otp = e.target.otp.value;
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;
    
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        try {
            const formData = { user_id, otp, password }; // Automatically captures all form fields
            await forgotPasswordVerifyOTPChangePassword(formData);
            setSnackbarText("Password Changed!")
			setTimeout(() => setSnackbarText(""), 3000);
            setShowForgotPasswordModal(false);
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false);
        }
    };
    


    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                {showLoadingForgotPasswordModal ? (
                    <div className="flex flex-col justify-center items-center gap-4">
                        <div>
                            Sending OTP.....
                        </div>
                        <CircularProgress/> 
                    </div>
                    )
                : 
                    (
                    <>
                        <h2 className="text-xl font-semibold mb-4">Change Password</h2>
                        {error && <h6 className="text-red-500">{error}</h6>}
                        <form onSubmit={handleSubmit}>
                            <input 
                                type="hidden" 
                                name="user_id" 
                                value={forgotPasswordUserId} 
                            />

                            <input 
                                type="text" 
                                name="otp" 
                                placeholder="OTP sent to Email"
                                className="mb-4 w-full border p-2"
                                required
                            />

                            <input 
                                type="password" 
                                name="password" 
                                placeholder="New Password"
                                className="mb-4 w-full border p-2"
                                required
                            />

                            <input 
                                type="password" 
                                name="confirmPassword" 
                                placeholder="Confirm Password"
                                className="mb-4 w-full border p-2"
                                required
                            />

                            <button 
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                                disabled={loading}
                            >
                                {loading ? "Submitting..." : "Submit"}
                            </button>

                            <button 
                                type="button"
                                onClick={() => setShowForgotPasswordModal(false)} 
                                className="ml-2 text-gray-600 underline"
                            >
                                Close
                            </button>
                        </form>
                    </>
                    )
                }
            </div>
        </div>
    );
}
