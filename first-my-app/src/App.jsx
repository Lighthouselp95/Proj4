import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Input from './Input.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
  <>
  <p>This is the first paragraph</p>
  <a href="https://www.google.com">This is Google</a>   
  <h1><a href='https://facebook.com'>Tittle for Page</a></h1>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <h2>This is a normal Tittle</h2>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia architecto alias omnis perferendis illo unde dicta, nihil sint nobis libero iure quasi excepturi voluptatum eveniet dolorum, quis, ab explicabo animi.  </p>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia architecto alias omnis perferendis illo unde dicta, nihil sint nobis libero iure quasi excepturi voluptatum eveniet dolorum, quis, ab explicabo animi.  </p>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia architecto alias omnis perferendis illo unde dicta, nihil sint nobis libero iure quasi excepturi voluptatum eveniet dolorum, quis, ab explicabo animi.  </p>
  
  <Input></Input>
  <Input></Input>
  <Input></Input>
  <Input></Input>
  </>
  )
}

export default App
