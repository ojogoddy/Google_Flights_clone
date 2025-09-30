import React from 'react'
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import type { SelectChangeEvent } from "@mui/material";
import UserSelector from './UserSelector';
import { Search, ArrowRightLeft } from "lucide-react"
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { TextField } from '@mui/material';


const FlightSearch: React.FC = () => {
  const [tripType, setTripType] = React.useState('round_trip');
  const [flightClass, setFlightClass] = React.useState('economy');
  const [origin, setOrigin] = React.useState('');
  const [destination, setDestination] = React.useState('');
  const [departDate, setDepartDate] = React.useState<dayjs.Dayjs | null>(dayjs());
  const [returnDate, setReturnDate] = React.useState<dayjs.Dayjs | null>(dayjs().add(7, 'day'));

  const handleTripTypeChange = (event: SelectChangeEvent) => {
    setTripType(event.target.value);
  };
 
  const handleClassChange = (event: SelectChangeEvent) => {
    setFlightClass(event.target.value);
  };

  const swapLocations = () => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
  };
  return (
    <div className="w-full mb-10 mx-auto bg-white md:border md:shadow-lg rounded-xl md:p-4 relative">
      <div className="flex flex-wrap items-center gap-4 md:mb-4">
        {/* trip type */}
        <div>
          <FormControl variant="standard" sx={{ m: 1, minWidth: 100 }} size='small'>
            <Select
              labelId="demo-simple-select-standard-label"
              id="demo-simple-select-standard"
              value={tripType}
              onChange={handleTripTypeChange}
              label="Age"
              sx={{ fontSize: "0.9rem" }}
              disableUnderline
              
            >

              <MenuItem value={"round_trip"}>Round trip</MenuItem>
              <MenuItem value={"one_way"}>One way</MenuItem>
              <MenuItem value={"multi_trip"}>Multi trip</MenuItem>
            </Select>
          </FormControl>
        </div>
        <UserSelector
          categories={[
            { label: "Adults", description: "Aged 12+", initialCount: 1 },
            { label: "Children", description: "Aged 2–11", initialCount: 0 },
            { label: "Infants", description: "Under 2 years", initialCount: 0 },
            { label: "Infants", description: "On lap", initialCount: 0 },
          ]}
          onDone={(result) => console.log("Final counts:", result)}
        />
        <div>
          <FormControl variant="standard" sx={{ m: 1, minWidth: 100 }} size='small'>
            <Select
              labelId="demo-simple-select-standard-label"
              id="demo-simple-select-standard"
              value={flightClass}
              onChange={handleClassChange}
              sx={{ fontSize: "0.9rem" }}
              disableUnderline
            >
              <MenuItem value={"economy"}>Economy</MenuItem>
              <MenuItem value={"premium_economy"}>Premium economy</MenuItem>
              <MenuItem value={"business"}>Business</MenuItem>
              <MenuItem value={"first"}>First</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>

      <div className="flex flex-col md:flex-row h-full gap-4 items-center mb-3 md:mb-12">
        <div className="w-full flex items-center gap-2">
          <TextField
            fullWidth
            size='small'
            label="From"
            variant="outlined"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder="Enter city or airport"
          />
          <button
            onClick={swapLocations}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors shrink-0"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600" />
          </button>
          <TextField
            fullWidth
            size='small'
            label="To"
            variant="outlined"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Enter city or airport"
          />
        </div>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <div className="w-full flex flex-col sm:flex-row gap-2 sm:gap-4">
            <DatePicker
              label="Departure"
              value={departDate}
              onChange={(newValue) => setDepartDate(newValue)}
              slotProps={{ textField: { size: 'small' } }}
              className=""
            />
            {tripType === 'round_trip' && (
              <DatePicker
                label="Return"
                value={returnDate}
                onChange={(newValue) => setReturnDate(newValue)}
                slotProps={{ textField: { size: 'small' } }}
              />
            )}
          </div>
        </LocalizationProvider>
      </div>

      <div className='mx-auto w-fit md:absolute md:-bottom-4 md:left-1/2 md:-translate-x-1/2 shadow-sm hover:bg-blue-600/90 transition-all duration-300 ease-in cursor-pointer gap-2 bg-[#1a73e8] px-4 py-2 rounded-3xl text-white flex items-center'> 
        <Search className="w-5"/>
        <p className="font-medium text-sm">Explore</p>
      </div>
    </div>
  )
}

export default FlightSearch