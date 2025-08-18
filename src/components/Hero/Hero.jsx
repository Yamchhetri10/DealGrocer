import React from 'react'
import Grocery from '../../assets/grocery.jpg';
import Button from '../Button/Button';
const Hero = () => {
  return (
    <section>
        <div className='min-h-screen max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col items-center md:pt-25 pt-35'>
            {/* Hero content goes here */}
          
          <div className='flex-1'>
            <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>Export best quality</span>
            <h1 className ='md:text-7xl/20 text-5xl/14 font-bold mt-4 '>
                Testy organic <span className='text-orange-500'>Fruits</span> and <span className='text-orange-500'>Vegetables</span><br/>  In Your city
            </h1>
            <p classname='text-zinc-600 md:text-lg text-md max-w-[530px]mt-5 mb-10'>
                Bred for a high content of beneficial substances. Our products are all fresh and healthy.
            </p>
            <Button content="Shop Now"/>

            
          </div>

          {/*hero image */}

          <div className='flex-1'>
            <img src={Grocery}alt="Hero Image"/>
          </div>
        </div>
    </section>
  )
}

export default Hero
