import React from 'react'
import { Hero } from './Hero'
import { Awards } from './Awards'
import { Eduction } from './Eduction'
import { Stats } from './Stats'
import { Pricing } from './Pricing'
import {OpenAccount} from '../OpenAccount'
import { Navbar } from '../Navbar'
import { Footer } from '../Footer'

export const HomePage = () => {
  return (
    <>
   
   <Hero/>
    <Awards/>
    <Stats/>
    <Pricing/>
    <Eduction/>
    <OpenAccount/>
    
    </>
  )
}
