import React from 'react'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }
  
  function a11yProps(index: number) {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

const SearchMore:React.FC = () => {
    const [value, setValue] = React.useState(0);
    const Location = ["London", "Washington", "Milan", "Osaka", "Chicago", "New Delhi", "Tokyo"]
    const Location2 = ["London", "Washington", "Milan", "Osaka", "Chicago", "New Delhi", "Tokyo"]
    const Location3 = ["Lagos" ]

    const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
      setValue(newValue);
    };
  return (
    <div className=' '>
        <h1 className='text-4xl mb-6'>Search more flights</h1>
        <h2 className='font-semibold text-xl mb-2'>
            Find cheap flights on popular routes
        </h2>
        <Box sx={{ width: '100%' }}>
        <Box sx={{ 
        borderBottom: 1, 
        borderColor: 'divider',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        '&::-webkit-scrollbar': {
          display: 'none' // Hide scrollbar but keep functionality
        }
      }}>
        <Tabs 
          value={value} 
          onChange={handleChange} 
          aria-label="basic tabs example"
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            minWidth: '100%',
            width: 'max-content'
          }}
        >
          <Tab 
            sx={{
              textTransform: 'none', 
              fontWeight: '500',
              minWidth: 'unset',
              px: 2,
              flexShrink: 0
            }} 
            label="Popular destinations from Lagos" 
            {...a11yProps(0)} 
          />
          <Tab 
            sx={{
              textTransform: 'none', 
              fontWeight: '500',
              minWidth: 'unset',
              px: 2,
              flexShrink: 0
            }} 
            label="Flights from other cities" 
            {...a11yProps(1)} 
          />
          <Tab 
            sx={{
              textTransform: 'none', 
              fontWeight: '500',
              minWidth: 'unset',
              px: 2,
              flexShrink: 0
            }} 
            label="Flights to Lagos" 
            {...a11yProps(2)} 
          />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 '>
            {Location.map((place, index) => (
                <ul key={index}>
                    <li className='text-[15px] text-[#1a73e8]'>Flights from Lagos to {place}</li>
                </ul>
            ))}
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 '>
            {Location2.map((place, index) => (
                <ul key={index}>
                    <li className='text-[15px] text-[#1a73e8]'>Flights from  {place}</li>
                </ul>
            ))}
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 '>
            {Location3.map((place, index) => (
                <ul key={index}>
                    <li className='text-[15px] text-[#1a73e8]'>Flights to {place}</li>
                </ul>
            ))}
        </div>
      </CustomTabPanel>
    </Box>
    </div>
  )
}

export default SearchMore