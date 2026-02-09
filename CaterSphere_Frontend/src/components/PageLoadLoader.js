import { CircularProgress } from '@mui/material'
import Image from 'next/image'
import React from 'react'

export default function PageLoadLoader() {
    return (
        <div className="w-full flex justify-center items-center animate-pulse">
            <Image 
                src={'/favicon.png'} 
                alt="Loading" 
                width={80} 
                height={80}  
                className="opacity-50"
            />
        </div>
    )
} 
