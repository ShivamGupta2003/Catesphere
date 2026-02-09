"use client";
import { loginWithGoogle } from "@/lib/fetcher";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useRouter, useSearchParams } from "next/navigation";

export default function GoogleSignIn({ setError }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const clientId = "578560678913-tbr46ueqecfhs9hpiitsu75f8u1flem1.apps.googleusercontent.com"; // Replace with actual Client ID


    const handleSuccess = async (res) => {
        try {
            // console.log(res);
            const response = await loginWithGoogle(res);
            // console.log(response);
            const nextPath = searchParams.get("next") || "/";
            // const nextPath = urlParams.get("next") || "/";
            router.push(nextPath);
            // router.push("/");
        } catch (error) {
            console.log(error);
            setError(error.message);
        }
    };


    return (
        <GoogleOAuthProvider clientId={clientId}>
            <div className="flex justify-center mt-4">
                <GoogleLogin
                    onSuccess={handleSuccess} 
                    onError={() => console.log("Login Failed")}
                />
            </div>
        </GoogleOAuthProvider>
    );
}