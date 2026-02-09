// export default function RegisterLayout({ children }) {
//     return (
//         <>
//         {children}
//         </>
//     )
// }
"use client";
import PageLoadLoader from "@/components/PageLoadLoader";
import { useState, useEffect } from "react";

export default function Layout({ children }) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false); // Page has mounted
    }, []);

    return loading ? (
        <PageLoadLoader/>
    ) : (
        <>{children}</>
    );
}
