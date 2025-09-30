
import './App.css'
import { TooltipProvider } from './Components/ui/tooltip'
import FlightHome from './Page/FlightHome'

function App() {

  return (
    <TooltipProvider>
     <FlightHome/>
    </TooltipProvider>
  )
}

export default App
