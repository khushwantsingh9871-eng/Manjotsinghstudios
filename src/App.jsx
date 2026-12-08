import { useState } from 'react'
import Intero from './component/Intero.jsx'
import './App.css'
import Manjot from './component/Manjot.jsx'
// import Im from './component/Im.jsx'
import Im from './component/AboutPopup.jsx'
import Parts from './component/Parts.jsx'
import Film from './component/Film.jsx'
import Music from './component/Music.jsx'
import Mixing from './component/mixing.jsx'
import Background from './component/Background.jsx'
import Audio from './component/Audio.jsx'
import Project from './component/Project.jsx'
import Coaching from './component/Coaching.jsx'
import End from './component/Last.jsx'

import { useContext } from 'react'
import UserContext from './context/userContext.jsx'
import SanityTest from './component/SanityTest.jsx'
function App() {
  // const [count, setCount] = useState(0)
      // const { } = useContext(UserContext);
       const { openContact, setOpenContact } = useContext(UserContext);
  return (
    <div className={` overflow-x-clip max-w-full w-full ${openContact ? '':''}`}>
      
       <Intero/>
       <Manjot/>
       <Parts/>
       <Film/>
       <Music/>
       <Mixing/>
       <Background/>
       <Audio/>
       <Project/>
       <Coaching/>
       <End/>
       {/* <SanityTest/> */}
    </div>
  )
    
  
}

export default App
