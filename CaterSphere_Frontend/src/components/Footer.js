"use client"
import { getAuthToken, getIsServiceProvider } from '@/lib/fetcher';
import React, { useEffect } from 'react';
import { usePathname, useRouter } from "next/navigation";

export default function Footer() {
    const router = useRouter();
    const token = getAuthToken();
    const currentPath = usePathname();
    const isServiceProvider = getIsServiceProvider();

    useEffect(() => {
        if (!token && 
            (
                currentPath == '/booking-requests' ||
                currentPath == '/caterer-dashboard' || 
                currentPath == '/my-bookings' || 
                currentPath == '/profile' ||
                currentPath == '/saved-services'
            )){
            router.replace(`/login?next=${currentPath}&unauthorized-access=true`);
        }
        else if (token && 
                currentPath == '/login' ||
                currentPath == '/register'
        ){
            router.back();
        }
        else if (token && !isServiceProvider && (currentPath == '/booking-requests' || currentPath == '/caterer-dashboard')){
            router.back();
        }
    }, [token, isServiceProvider]);


    return (
        <div className='flex flex-row flex-wrap justify-center shadow-[0px_0px_25px_5px_#e5e5fe] bg-[#f0f8ff] items-center pr-2 pl-2 pt-5 pb-5 mt-8'>
            {/* <div className='flex flex-row overflow-wrap'>
                <div>

                </div>
            </div> */}
            <h3>
               © 2025 CaterSphere. All rights reserved. 
            </h3>
        </div>
    )
}