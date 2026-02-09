"use client";
import Image from 'next/image'
import React, { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link';
import { getAuthToken, getIsServiceProvider, LogoutUserApi } from '@/lib/fetcher';
import { Menu, Close, Login, AccountCircle, Bookmark, ExitToApp, Person, CalendarToday, PersonAdd  } from "@mui/icons-material";
import { Drawer, IconButton, Popover, List, ListItem, ListItemText } from "@mui/material";
import { Home, Restaurant, Dashboard, Assignment } from "@mui/icons-material";


export default function Navbar() {
    const router = useRouter();
    const currentPath = usePathname();
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const token = getAuthToken();
	const isServiceProvider = getIsServiceProvider();

    const LogoutUser = () => {
		LogoutUserApi();
        if ( 
            currentPath == '/booking-requests' ||
            currentPath == '/caterer-dashboard' || 
            currentPath == '/my-bookings' || 
            currentPath == '/profile' ||
            currentPath == '/saved-services'
        ){
            router.push("/");
        }
        else{
            window.location.reload();
        }
	}

    const handleDrawerClose = () => {setIsDrawerOpen(false)};


    return (
        <>
            <div className='flex flex-row justify-between shadow-lg shadow-[#e5e5fe] bg-[#f0f8ff] items-center pr-2 pl-2 h-18 z-50 bg-opacity-50 bg-gradient-to-b from-[#f0f8ff]/100 to-[#f0f8ff]/20 '>
                
                {/* Show on Big Screens */}
                <div className='hidden md:flex flex flex-row items-center'>
                    
                    <Image 
                        className='ml-3'
                        src='/cater-sphere-logo.png' 
                        width={170} 
                        height={20} 
                        alt='logo'
                        style={{ width: "auto", height: "auto" }} />

                    <ul className="flex justify-center space-x-3 mt-1 ml-8 font-bold text-lg">
                        <Buttons1 />
                    </ul>
                </div>
                
                {/* Show on Big Screens */}
                <div className='hidden md:block mr-4'>
                    <ul className="items-center flex justify-center space-x-3 mt-1 ml-5 font-bold text-lg">
                        {isServiceProvider && (
                            <Buttons2 />
                        )}
                        <ProfileMenu
                            currentPath={currentPath}
                            router={router}
                            token={token}
                            LogoutUser={LogoutUser}
                            handleDrawerClose={handleDrawerClose}
                            setIsDrawerOpen={setIsDrawerOpen}
                        />
                    </ul>
                </div>

                {/* Show on Small Screens */}
                <div className="md:hidden flex items-center justify-between flex-1">
                    <IconButton onClick={() => setIsDrawerOpen(true)} color="inherit">
                        <Menu fontSize="large" />
                    </IconButton>
                    <Image 
                        src="/cater-sphere-logo.png" 
                        width={170} 
                        height={20} 
                        alt="logo" 
                        style={{ width: "auto", height: "auto" }}
                    />
                    <ProfileMenu
                        currentPath={currentPath}
                        router={router}
                        token={token}
                        LogoutUser={LogoutUser}
                        handleDrawerClose={handleDrawerClose}
                        setIsDrawerOpen={setIsDrawerOpen}
                    />
                </div>
            </div>

            <Drawer 
                anchor="left" 
                open={isDrawerOpen} 
                onClose={() => setIsDrawerOpen(false)}
                sx={{ "& .MuiDrawer-paper": { width: "260px", padding: "20px", backgroundColor: "#f8fafc" } }}
            >
                {/* Close Button */}
                <div className="flex justify-end">
                    <IconButton onClick={() => setIsDrawerOpen(false)} className="p-2 text-gray-600 hover:text-gray-900">
                        <Close fontSize="medium" />
                    </IconButton>
                </div>

                {/* Navigation Items */}
                <ul className="flex flex-col space-y-3 text-gray-800 font-semibold">
                    <Buttons1 handleDrawerClose={handleDrawerClose} />
                    {isServiceProvider && <Buttons2 handleDrawerClose={handleDrawerClose} />}
                </ul>
            </Drawer>

        </>
    )
}


const Buttons1 = ({ handleDrawerClose }) => {
    return (
        <>
            <li>
                <Link href="/" className="hover:underline flex items-center" onClick={handleDrawerClose}>
                    <Home className="mr-2" />
                    Home
                </Link>
            </li>
            <li>
                <Link href="/catering" className="hover:underline flex items-center" onClick={handleDrawerClose}>
                    <Restaurant className="mr-2" />
                    Catering
                </Link>
            </li>
        </>
    );
};

// Caterer Buttons
const Buttons2 = ({ handleDrawerClose }) => {
    return (
        <>
            <li>
                <Link
                    onClick={handleDrawerClose}
                    href="/caterer-dashboard" 
                    className="hover:underline flex items-center">
                    <Dashboard className="mr-2" />
                    Dashboard
                </Link>
            </li>
            <li>
                <Link
                    onClick={handleDrawerClose}
                    href="/booking-requests" 
                    className="hover:underline flex items-center">
                    <Assignment className="mr-2" />
                    Booking Request
                </Link>
            </li>
        </>
    );
};


const ProfileMenu = ({ currentPath, router, token, LogoutUser, setIsDrawerOpen }) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (event) => setAnchorEl(event.currentTarget);
    const handleClose = () => setAnchorEl(null);

    return (
        <>
            <IconButton color="inherit" onClick={handleOpen}>
                <AccountCircle fontSize="large" />
            </IconButton>

            <Popover
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <List>
                    {!token ? (
                        <>
                            <ListItem button onClick={() => { 
                                currentPath == '/register' ? router.push(`/login`) : router.push(`/login?next=${currentPath}`); 
                                setIsDrawerOpen(false); 
                                handleClose();
                            }}>
                                <Login className="mr-2" />
                                <ListItemText primary="Login" />
                            </ListItem>
                            <ListItem button onClick={() => { 
                                currentPath == '/login' ? router.push(`/register`) : router.push(`/register?next=${currentPath}`); 
                                setIsDrawerOpen(false); 
                                handleClose();
                            }}>
                                <PersonAdd className='mr-2' />
                                <ListItemText primary="Register" />
                            </ListItem>
                        </>
                    ) : (
                        <>
                            <ListItem button component={Link} href="/my-bookings" onClick={handleClose}>
                                <CalendarToday className="mr-2" />
                                <ListItemText primary="My Bookings" />
                            </ListItem>
                            <ListItem button component={Link} href="/saved-services" onClick={handleClose}>
                                <Bookmark className="mr-2" />
                                <ListItemText primary="Saved Services" />
                            </ListItem>
                            <ListItem button component={Link} href="/profile" onClick={handleClose}>
                                <Person className="mr-2" />
                                <ListItemText primary="Profile" />
                            </ListItem>
                            <ListItem button onClick={() => { LogoutUser(); handleClose(); }}>
                                <ExitToApp className="mr-2" />
                                <ListItemText primary="Logout" />
                            </ListItem>
                        </>
                    )}
                </List>
            </Popover>
        </>
    );
};
