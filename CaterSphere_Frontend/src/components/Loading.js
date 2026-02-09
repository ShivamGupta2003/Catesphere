import Image from "next/image";

export default function Loading() {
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
    // <div className="text-center text-lg">Loading...</div>;
} 