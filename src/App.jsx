import React from 'react'
import Navbar from './components/Navbar'
import Section from './components/Section'
import './components/styles.css'
import Doctorcard from './components/Doctorcard';
import Addnewdoctor from './components/Addnewdoctor';
// import { useState } from 'react';
function App() {
  // let [count,setCount]=useState(0)
  return (
    <div>
      
      <Navbar />
      <Section />
      <div className='doctorparent'>
      
      <Doctorcard name ='John' specialization='Heart' gender='Male'/>
      <Doctorcard name ='Sivaram' specialization='Ortho' gender='Male'/>
      <Doctorcard name ='Teja' specialization='Muscles' gender='feMale'/>
      <Doctorcard name ='Vasavi' specialization='Heart' gender='feMale'/>
      <Doctorcard name ='Madhu' specialization='pyscho' gender='Male'/>
      <Doctorcard name ='John' specialization='Neuro' gender='Male'/>
      <Doctorcard name ='John' specialization='skin' gender='Male'/>
      

      </div>
      { <Addnewdoctor /> }
    </div>
  )
}

export default App