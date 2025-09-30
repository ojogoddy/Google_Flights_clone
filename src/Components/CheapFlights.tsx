import { ChevronRight, CircleAlert } from 'lucide-react'
import { staticMap } from '@/assets'
import React from 'react'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from './ui/breadcrumb'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import FlightIcon from '@mui/icons-material/Flight';
import { Airlines, DirectionsCarFilledOutlined, LocationOnOutlined } from '@mui/icons-material';


const CheapFlights: React.FC = () => {
    const imageUsed = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJXr8R68iO2MG60-lrzYcdUBehyhae2b34Bc9h1vyq7en0ZqmfGQuzwxg2lZ7QNpuAX-NNn-yq9-U7QJ_ONiFT1nD4GYTGF__euCVLA"
    const trips = [
        {
            city: "London",
            price: "NGN 420,000",
            dates: "Oct 1 - Oct 7",
            stops: "1 stop",
            duration: "7 hr 30 min",
            airline: "British Airways",
            imageUrl: imageUsed,
        },
        {
            city: "Paris",
            price: "NGN 380,000",
            dates: "Oct 2 - Oct 8",
            stops: "Non-stop",
            duration: "6 hr 45 min",
            airline: "Air France",
            imageUrl: imageUsed,
        },
        {
            city: "Dubai",
            price: "NGN 300,000",
            dates: "Oct 3 - Oct 9",
            stops: "Non-stop",
            duration: "8 hr 20 min",
            airline: "Emirates",
            imageUrl: imageUsed,
        },
        {
            city: "New York",
            price: "NGN 550,000",
            dates: "Oct 5 - Oct 12",
            stops: "1 stop",
            duration: "15 hr 10 min",
            airline: "Delta",
            imageUrl: imageUsed,
        },
        {
            city: "Cape Town",
            price: "NGN 250,000",
            dates: "Oct 6 - Oct 13",
            stops: "Non-stop",
            duration: "6 hr 5 min",
            airline: "South African Airways",
            imageUrl: imageUsed,
        },
        {
            city: "Toronto",
            price: "NGN 600,000",
            dates: "Oct 7 - Oct 14",
            stops: "2 stops",
            duration: "18 hr 40 min",
            airline: "Air Canada",
            imageUrl: imageUsed,
        },
    ];
    const flightData = [
        { destination: 'Abuja', schedule: 'Direct flights every day', duration: '1 hr 20 min +' },
        { destination: 'Accra', schedule: 'Direct flights every day', duration: '1 hr +' },
        { destination: 'Port Harcourt', schedule: 'Direct flights every day', duration: '1 hr 10 min +' },
        { destination: 'Asaba', schedule: 'Direct flights every day', duration: '1 hr 10 min +' },
        { destination: 'Owerri', schedule: 'Direct flights every day', duration: '1 hr 10 min +' },
    ];
    return (
        <div>
            <Breadcrumb className='mb-6'>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <BreadcrumbPage className='text-[#1a73e8] hover:text-[#174ea6] cursor-pointer'>Flights</BreadcrumbPage>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>From Lagos</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <h1 className='text-2xl md:text-4xl mb-6'>Cheap flights from Lagos</h1>
            <div className='flex items-center gap-2 mb-3'>
                <p className='text-xl font-semibold'>Popular trips from Lagos</p> <CircleAlert className="w-4 mt-1" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:gap-6 gap-4 mb-6">
                {trips.map((trip, index) => (
                    <div
                        key={index}
                        className="bg-white flex rounded-lg cursor-pointer overflow-hidden transition duration-300"
                    >
                        <div className='rounded-lg overflow-hidden'>
                            <img
                                src={trip.imageUrl}
                                alt={`${trip.city} landmark`}
                                className="md:w-96 w-64 h-32 object-cover"
                            />
                        </div>
                        <div className="p-4 w-full">
                            <div className="flex justify-between w-full items-center mb-1">
                                <h3 className=" font-semibold text-gray-800">{trip.city}</h3>
                                <h3 className=" font-semibold text-black">{trip.price}</h3>
                            </div>
                            <p className="text-sm text-gray-500 mb-1">{trip.dates}</p>
                            <p className="text-sm text-gray-500">
                                {trip.stops} · {trip.duration} · {trip.airline}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex items-center gap-2 mb-4'>
                <p className='text-2xl font-semibold'>Find cheap flights from Lagos to anywhere</p>
            </div>
            <div className="relative w-full  rounded-xl overflow-hidden mb-6 ">
                <img
                    src={staticMap}
                    alt="World Map"
                    className="w-full md:h-full h-48 object-cover"
                />

                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition duration-300 flex items-center justify-center">
                    <button className="px-5 py-1 bg-white text-blue-600 font-medium text-sm rounded-full  transition">
                        Explore destinations
                    </button>
                </div>
            </div>
            <div className='flex items-center gap-2 mb-4'>
                <p className='text-2xl font-semibold'>Popular airlines with direct flights from Lagos</p>
            </div>
            <div>
                <Accordion
                    type="multiple"
                    className="w-full grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-6"
                >
                    <AccordionItem value="item-1" className='border px-2 rounded-lg'>
                        <AccordionTrigger >
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full flex items-center justify-center '>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className='text-gray-500 font-normal '>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2" className='border px-2 rounded-md'>
                        <AccordionTrigger >
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full'>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className=' text-gray-500 font-normal '>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3" className='border px-2 rounded-md'>
                        <AccordionTrigger>
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full '>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className=' text-gray-500 font-normal '>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4" className='border px-2 rounded-md'>
                        <AccordionTrigger>
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full '>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className=' text-gray-500 font-normal '>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5" className='border px-2 rounded-md'>
                        <AccordionTrigger>
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full'>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className=' text-gray-500 font-normal'>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-6" className='border px-2 rounded-md'>
                        <AccordionTrigger>
                            <div className='flex gap-2'>
                                <div className='w-10 h-10 rounded-full'>
                                    <Airlines className='text-gray-500' fontSize='large' />
                                </div>
                                <div>
                                    <h2 className='text-medium text-lg'>Air Peace</h2>
                                    <p className=' text-gray-500 font-normal '>Fly from lagos (LOS)</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-4 text-balance">
                            <div>
                                <div className="w-full">

                                    {flightData.map((flight, index) => (
                                        <div
                                            key={flight.destination}
                                            className={`grid grid-cols-12 gap-2 p-4 cursor-pointer hover:bg-blue-50 transition-colors duration-200 ${index !== flightData.length - 1 ? 'border-b border-gray-100' : ''
                                                }`}
                                        >
                                            <div className="col-span-3 font-medium text-gray-900">
                                                {flight.destination}
                                            </div>
                                            <div className="col-span-5 text-gray-600">
                                                {flight.schedule}
                                            </div>
                                            <div className="col-span-4 flex justify-end items-center gap-2">
                                                <span className="text-gray-600">
                                                    {flight.duration}
                                                </span>
                                                <ChevronRight className="font-normal text-gray-600 size-4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-4 w-full flex justify-center border-gray-100">
                                    <button className=" text-[#1a73e8] text-sm border w-fit font-medium py-2 px-3 rounded-full transition-colors duration-200 ">
                                        Explore all Air Peace flights
                                    </button>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div >

            <div className='my-7'>
                <div className='flex items-center gap-2 mb-3'>
                    <p className='text-2xl font-semibold'>Popular trips from Lagos</p> <CircleAlert className="w-4 mt-1" />
                </div>
                <div>
                    <div className='flex items-center gap-4'>
                        <div className='w-6 h-6 flex items-center justify-center rounded-full bg-blue-600 text-white'>
                            <FlightIcon fontSize='inherit' />
                        </div>
                        <div>
                            <h2 className='font-semibold text-[17px]'>Murtala Muhammed International Airport (LOS)</h2>
                            <div className="flex flex-wrap items-center gap-2 text-gray-600">
                                <span>Lagos</span>
                                <span>·</span>
                                <span>Nigeria</span>
                                <span>·</span>
                                <div className="flex items-center gap-1">
                                    <DirectionsCarFilledOutlined fontSize='small' />
                                    <span>25 min</span>
                                </div>
                                <span>·</span>
                                <div className="flex items-center gap-1">
                                    <LocationOnOutlined fontSize='small' />
                                    <span>8 km</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default CheapFlights