import React from 'react'
import { Hero } from './Hero'
import { OpenAccount } from '../OpenAccount'
import {Brokerage} from '../pricing/Brokerage'

export const PricingPage = () => {
  return (
    <>
    <Hero/>
    <OpenAccount/>
    <Brokerage/>
    </>
  )
}
