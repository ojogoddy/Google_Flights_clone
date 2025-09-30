import React from 'react'
import { Accordion,  AccordionContent, AccordionItem, AccordionTrigger, } from './ui/accordion'

const FrequentQuestions:React.FC = () => {
  return (
    <div className='mb-8 mt-10'>
        <h2 className='font-semibold text-2xl mb-1'>
            Frequently asked questions about flying from Lagos
        </h2>
        <Accordion
      type="multiple"
      className="w-full"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger className='text-base font-medium'>What is the best airline to fly from Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          <br />
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger className='text-base font-medium'>Which cities have direct flights from Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days. <br />
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger className='text-base font-medium'>What are some good flight destinations from Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition. <br />
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-4">
        <AccordionTrigger className='text-base font-medium'>What is the best airport to fly out of Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Lagos is served by only one major airport: Murtala Muhammed International Airport, 8 km away from the city center.
          </p>
          
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-5">
        <AccordionTrigger className='text-base font-medium'>How long before a flight should I arrive at the airport in Lagos ?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            It's usually recommended that you arrive at the airport 2 hours before departure time for a domestic flight and 3 hours before an international flight to allow for time to check in, clear security, and handle unexpected delays.
          <br />
            Check with your airline for any unique guidance and monitor the airport's website for updates or changes to procedures.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-6">
        <AccordionTrigger className='text-base font-medium'>How can I find last-minute flight deals from Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            It's usually recommended that you arrive at the airport 2 hours before departure time for a domestic flight and 3 hours before an international flight to allow for time to check in, clear security, and handle unexpected delays.
          <br />
            Check with your airline for any unique guidance and monitor the airport's website for updates or changes to procedures.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-7">
        <AccordionTrigger className='text-base font-medium'>What is the cheapest place to fly from Lagos?</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            You can find cheap flight deals from Lagos to anywhere in the world on Google Flights.
          <br />
            Just enter Lagos as your departure city, choose Anywhere as the destination, and tap Explore.
          <br />
            You can pick specific dates or leave departure and return dates blank if your plans are flexible.
         <br />
            The cheapest flight deals to popular destinations will appear.
          <br />
            You can filter the results to see only nonstop flights or flights under a certain price to more easily plan your perfect low cost trip.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
    </div>
  )
}

export default FrequentQuestions