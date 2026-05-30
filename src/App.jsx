import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import ClockHeading from './ClockHeading'
import ClockSlogan from './ClockSlogan'
import CurrentTime from './CurrentTime'

function App() {
  return <center>
    <ClockHeading></ClockHeading>
    <ClockSlogan></ClockSlogan>
    <CurrentTime></CurrentTime>
  </center>
}

export default App
