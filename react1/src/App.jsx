import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import ProductTab from './ProudctTab.jsx'
// import MsgBox from './MsgBox.jsx'
// import BigBox from './BigBox.jsx' 
import Button from './Button'
import From from './Form'

function App() {

  return (
    <>
    {/* <MsgBox userName="Shalu" textColor="yellow"/>
    <MsgBox userName="Shalu" textColor="blue"/>
    <ProductTab/> */}

    {/* <h2>BlockBuster Deals | Shop Now</h2>
    <BigBox /> */}
    <Button/>
    <From/>
    </>
  )
}

export default App
