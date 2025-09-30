import { flightHero, googleLogo } from '@/assets';
import { ExploreIcon, FlightsIcon, GoogleAppsIcon, HotelsIcon, TravelIcon, VacationRentalsIcon } from '@/assets/Icons';
import CheapFlights from '@/Components/CheapFlights';
import FlightSearch from '@/Components/FlightSearch';
import Footer from '@/Components/Footer';
import FrequentQuestions from '@/Components/FrequentQuestions'
import SearchMore from '@/Components/SearchMore';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/Components/ui/tooltip';
import { Menu, } from "lucide-react";
import { useState } from "react";
import React from 'react'

const FlightHome: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("Flights");

    const navItems = [
        { name: "Travel", icon: <TravelIcon /> },
        { name: "Explore", icon: <ExploreIcon /> },
        { name: "Flights", icon: <FlightsIcon /> },
        { name: "Hotels", icon: <HotelsIcon /> },
        { name: "Vacation rentals", icon: <VacationRentalsIcon /> },
    ];
    return (
        <div>
            {/* header */}
            <header className="w-full bg-white border-b sticky top-0 z-50">
                <div className=" px-2 flex items-center justify-between  h-16">
                    <div className="flex items-center gap-2 pr-4 lg:pr-6">
                        <Tooltip>
                            <TooltipTrigger>
                                <p className="p-3 transition-all duration-300 rounded-full hover:bg-gray-100">

                                    <Menu className="w-6 h-6 text-gray-700" onClick={() => setMenuOpen(!menuOpen)} />
                                </p>
                            </TooltipTrigger>
                            <TooltipContent className='bg-gray-600'>
                                <p>Main menu</p>
                            </TooltipContent>
                        </Tooltip>

                        <a href="/" className=" mt-1">
                            <img src={googleLogo} alt="googleLogo" height={48} width={68} />
                        </a>
                    </div>

                    {/* Center Nav (Desktop) */}
                    <div className='flex items-center justify-between flex-1 pr-2 '>
                        <nav className=" flex items-center gap-2 overflow-y-hidden">
                            {navItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={() => setActive(item.name)}
                                    className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${active === item.name
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-700 hover:bg-gray-100 border"
                                        }`}
                                >
                                    <span className='text-blue-600'>{item.icon}</span>
                                    {item.name}
                                </button>
                            ))}
                        </nav>
                        <Tooltip>
                            <TooltipTrigger>
                                <div className='text-gray-500 p-2 transition-all duration-300 rounded-full hover:bg-gray-100 '>
                                    <svg enable-background="new 0 0 24 24" height="18" viewBox="0 0 24 24" width="18" focusable="false" className="VvN78c unDued NMm5M"><rect fill="none" height="24" width="24"></rect><path fill="currentColor" d="M12,3c-4.97,0-9,4.03-9,9s4.03,9,9,9s9-4.03,9-9c0-0.46-0.04-0.92-0.1-1.36c-0.98,1.37-2.58,2.26-4.4,2.26 c-2.98,0-5.4-2.42-5.4-5.4c0-1.81,0.89-3.42,2.26-4.4C12.92,3.04,12.46,3,12,3L12,3z"></path></svg>
                                </div>
                            </TooltipTrigger>
                            <TooltipContent className='bg-gray-600'>
                                <p>Change appearance</p>
                            </TooltipContent>
                        </Tooltip>

                    </div>
                    {/* Right Section */}
                    <div className="flex items-center gap-1">
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className="p-2 rounded-full text-gray-700 hover:bg-gray-100">
                                    <GoogleAppsIcon />
                                </button>
                            </TooltipTrigger>
                            <TooltipContent className='bg-gray-600'>
                                <p>Google Apps</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <button className="p-1 rounded-full hover:bg-gray-100">
                                    <div className='text-white text-base bg-gray-800 rounded-full h-8 w-8 '>g</div>
                                </button>
                            </TooltipTrigger>
                            <TooltipContent className='bg-gray-600'>
                                <p>Google Account</p>
                                <p>John Doe</p>
                                <p>johndoe@gmail.com</p>
                            </TooltipContent>
                        </Tooltip>


                    </div>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="md:hidden bg-white border-t shadow-sm">
                        {/* <nav className="flex flex-col p-4 space-y-3 text-gray-700">
                            <a href="/flights" className="hover:text-blue-600">Flights</a>
                            <a href="/stays" className="hover:text-blue-600">Stays</a>
                            <a href="/explore" className="hover:text-blue-600">Explore</a>
                        </nav> */}
                    </div>
                )}
            </header>
            <div className='max-w-5xl mx-auto md:px-6 px-4'>
                {/* hero section */}
                <div className='relative mb-10'>
                    <img src={flightHero} alt="hero" />
                    <h1 className='md:text-[48px] text-3xl md:font-medium absolute bottom-0 left-0 right-0 text-center'>Flights</h1>
                </div>
                {/* flight search*/}
                <FlightSearch />
                {/* cheap flights section */}
                <CheapFlights />
                {/* frequently asked questions */}
                <FrequentQuestions />
                {/* search more flights */}
                <SearchMore/>
                {/* footer */}
                <Footer/>
            </div>

        </div>
    )
}

export default FlightHome