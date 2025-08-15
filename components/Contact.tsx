import React from 'react'
import {BgContact} from './BgContact'


import { HyperText } from "@/components/magicui/hyper-text";

 function HyperTextDemo() {
  return <HyperText>Contact Now</HyperText>;
}


const Contact = () => {
  return (
    <div className='flex  gap-10 flex-col items-center justify-center w-full h-[70dvh]'>
        <HyperTextDemo/>
        <BgContact/>
    </div>
  )
}

export default Contact