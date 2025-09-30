import { Banknote, Globe } from 'lucide-react'
import React from 'react'
import { LocationOnOutlined } from '@mui/icons-material';

const Footer:React.FC = () => {
  return (
    <footer className='mt-3 border-t text-center'>
        <div className='flex flex-col md:flex-row justify-center gap-3 mb-4 py-6'>
            <button className='flex text-center w-fit items-center font-medium gap-2 rounded-2xl border border-gray-300 px-3 py-1 text-[#1a73e8] hover:bg-gray-50 transition'>
                <Globe  className="w-4 h-4" />
                <span>Language · English (United States)</span>
            </button>
           <div className='flex gap-3'>
           <button className='flex items-center font-medium gap-2 rounded-full border border-gray-300 px-3 py-1 text-[#1a73e8] hover:bg-gray-50 transition'>
            <LocationOnOutlined className="w-4 h-4" />
            <span>Location · Nigeria</span>
            </button>
            <button className='flex items-center font-medium gap-2 rounded-full border border-gray-300 px-3 py-1 text-[#1a73e8] hover:bg-gray-50 transition'>
            <Banknote className="w-4 h-4" />
            <span>Currency · NGN</span>
            </button>
           </div>
        </div>
        <p className='text-[#70757a] text-sm'>Current language and currency options applied: English (United States) - Nigeria - NGN <br /> Displayed currencies may differ from the currencies used to purchase flights. <a href="#" className="ml-1 text-[#1a73e8] hover:underline">Learn more</a></p>

        <nav className='mt-10 '>
            <ul className='flex flex-wrap justify-center gap-6 mb-6 text-[#1a73e8]'>
                <li><a href="#" className="hover:underline">About</a></li>
                <li><a href="#" className="hover:underline">Privacy</a></li>
                <li><a href="#" className="hover:underline">Terms</a></li>
                <li><a href="#" className="hover:underline">Join user studies</a></li>
                <li><a href="#" className="hover:underline">Feedback</a></li>
                <li><a href="#" className="hover:underline">Help center</a></li>
            </ul>
        </nav>
    </footer>
  )
}

export default Footer