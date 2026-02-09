"use client";
// const API_BASE_URL = "http://localhost:8080";
// const API_BASE_URL = "http://192.168.108.125:8080";
const API_BASE_URL = "https://catering-services-backend.onrender.com";

// Basic Functions
const TOKEN_MAX_AGE = 30 * 24 * 60 * 60;

export const getAuthToken = () => {
    if (typeof document !== 'undefined') {
        const cookies = document.cookie.split("; ");
        const tokenCookie = cookies.find(row => row.startsWith("authToken="));
        return tokenCookie ? tokenCookie.split("=")[1] : null;
    }
    return 0;
};

export const setIsServiceProviderApi = () => {
    if (typeof document !== 'undefined') {
        document.cookie = `isServiceProvider=true;max-age=${60 * 60}`;
    }
};

export const getIsServiceProvider = () => {
    if (typeof document !== 'undefined') {
        const cookies = document.cookie.split("; ");
        const tokenCookie = cookies.find(row => row.startsWith("isServiceProvider="));
        return tokenCookie ? tokenCookie.split("=")[1] : null;
    }
};


// ----------------------------------------
// User Register and Login Management

export async function registerUser(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });
  
        const responseData = await response.json(); // Parse JSON response
  
        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }
  
        return responseData;
    } catch (error) {
        console.log("Register API Error:", error);
        throw error; // Re-throw error with status code
    }
}

export async function verifyOtp(formData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
  
      const responseData = await response.json(); // Parse JSON response
  
      if (!response.ok) {
        throw { status: response.status, message: responseData.error };
      }
  
      return responseData;
    } catch (error) {
      console.log("Verify OTP Error:", error);
      throw error; // Re-throw error with status code
    }
}


export async function loginUser(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const responseData = await response.json(); // Parse JSON response

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        const isServiceProvider = responseData.isServiceProvider;
        if (isServiceProvider){
            if (typeof document !== 'undefined') {
                document.cookie = `isServiceProvider=true;max-age=${TOKEN_MAX_AGE}`;
            }
        }

        // Store token in cookies (expires in 7 days)
        if (typeof document !== 'undefined') {
            document.cookie = `authToken=${responseData.token}; path=/; max-age=${TOKEN_MAX_AGE}; Secure; SameSite=Strict`;
        }
        return responseData;
    } catch (error) {
        console.error("Login API Error:", error);
        throw error;
    }
}

export async function forgotPasswordSendOTP(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/forgot-password-send-otp`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("OTP Send Failed:", error);
        throw error;
    }
}


export async function forgotPasswordVerifyOTPChangePassword(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/forgot-password-verify-otp-change-password`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("Password Change Error:", error);
        throw error;
    }
}



export async function loginWithGoogle(res) {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/google-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ credential: res.credential }),
        });

        const responseData = await response.json(); // Parse JSON response

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        const isServiceProvider = responseData.isServiceProvider;
        if (isServiceProvider){
            if (typeof document !== 'undefined') {
                document.cookie = `isServiceProvider=true;max-age=${TOKEN_MAX_AGE}`;
            }
        }

        // Store token in cookies (expires in 7 days)
        if (typeof document !== 'undefined') {
            document.cookie = `authToken=${responseData.token}; path=/; max-age=${TOKEN_MAX_AGE}; Secure; SameSite=Strict`;
        }
        // ${7 * 24 * 60 * 60}
        return responseData;
    } catch (error) {
        console.error("Login Error:", error);
        throw error;
    }
}


export const LogoutUserApi = () =>{
    if (typeof document !== 'undefined') {
        document.cookie = "authToken=; path=/; max-age=0;";
        document.cookie = `isServiceProvider=;max-age=0`;
    }
    return true;
}





// ----------------------------------------
// Profile APIs 

// Fetch user profile
export async function getUserProfile() {
    
    try {
        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            }
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("Profile Fetch Error:", error);
        throw error;
    }
}

// Update user profile
export async function updateUserProfile(formData) {
    const token = getAuthToken();

    try {
        const response = await fetch(`${API_BASE_URL}/user/profile`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization" : `Bearer ${token}`

            },
            credentials: "include",
            body: JSON.stringify(formData),
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Profile Fetch Error:", error);
        throw error;
    }
}

// Fetch user addresses
export async function getUserAddresses() {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            }
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Address Fetch Error:", error);
        throw error;
    }
}

// Add a new address
export async function addUserAddress(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/address`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Add Address Error:", error);
        throw error;
    }
}


export async function registerServiceProvider(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Add Address Error:", error);
        throw error;
    }
}


// ----------------------------------------
// Dashboard 
export async function addCatererService(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/add-service`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Add Service Error:", error);
        throw error;
    }
}


export async function getCatererServices() {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/my-services`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            }
        });
        const responseData = await response.json();

        // if (response.status == 401){
        //     RedirectToLogin();
        //     console.log("Login Again");
        // }
       
        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Services Fetch Error:", error);
        throw error;
    }
}


export async function addCatererServiceImage(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/upload-image`, {
            method: "POST",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
            body: formData,
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Add Image Error:", error);
        throw error;
    }
}


// Booking Request
export async function getCatererServicesBookingRequests() {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/bookings`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

       
        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("Booking Requests Fetch Error:", error);
        throw error;
    }
}

// Send Payment Requests 
export async function sendPaymentRequestAPI(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/send-payment-request`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Payment Request Error:", error);
        throw error;
    }
}




// Caterer Service List
export async function getAllServicesOfAllProviders() {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/list-services`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Services Fetch Error:", error);
        throw error;
    }
}

// Caterer Service Display
export async function getServiceById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/caterer/services/${id}`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("Services Fetch Error:", error);
        throw error;
    }
}

export async function getIsServiceSaved(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/saved-service?service_id=${id}`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.log("Services Saved Check Error:", error);
        throw error;
    }
}

// Caterer Service Display
export async function addReview(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/reviews`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Review add Error:", error);
        throw error;
    }
}




// Caterer Service Display [catering]
export async function saveService(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/user/saved-service`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Service Save Error:", error);
        throw error;
    }
}

// Caterer Service Display [catering]
export async function bookCatererService(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings/book`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Booking Error:", error);
        throw error;
    }
}




// Get all My Bookings
export async function getAllMyBookings() {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings/my-bookings`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Bookings Fetch Error:", error);
        throw error;
    }
}
export async function sendPaymentInitiateAPI(formData) {
    try {
        const response = await fetch(`${API_BASE_URL}/payments/initiate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getAuthToken()}`
            },
            credentials: "include",
            body: JSON.stringify(formData),
        });

        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Payment Initiation Error:", error);
        throw error;
    }
}

export function dummyPaymentCallbackAPI(formData) {
    fetch(`${API_BASE_URL}/payments/callback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAuthToken()}`
        },
        credentials: 'include',
        body: JSON.stringify(formData),
    });
}





// Saved Caterer Display
export async function getAllSavedServices() {
    try {
        const response = await fetch(`${API_BASE_URL}/user/saved-services`, {
            method: "GET",
            credentials: "include",
            headers: {
                Authorization: `Bearer ${getAuthToken()}`
            },
        });
        const responseData = await response.json();

        if (!response.ok) {
            throw { status: response.status, message: responseData.error };
        }

        return await responseData;
    } catch (error) {
        console.error("Services Fetch Error:", error);
        throw error;
    }
}