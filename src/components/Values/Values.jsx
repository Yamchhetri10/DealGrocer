import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import Basket from '../../assets/food.webp'
const values = () => {

    const leftValues= value.map(item=>{
        return(
            <div>
               <div>
                   <span>{item.icon}</span>
               </div>
            </div>
        )
    })
    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                 <Heading highlight="Our" heading="Value"/>
                {/* Values list */}
                  
                  <div className='flex'>
                {/* Values left */}
                    <div>

                    </div>
                    <div>
                        <img src={Basket}/>
                    </div>
                {/* Values right */}
                  </div>

            </div>
        </section>
    )
}

export default values

const value = [
    {
      id: 1,  
      title:'Trust', 
      description: 'We build trust with our customers by providing high-quality products, transparent pricing, and exceptional customer service.',
      icon: <FaHeart />
    },

     {
      id: 2,  
      title:'Freshness', 
      description: 'We ensure the freshness of our products by sourcing directly from local farmers and suppliers, delivering them to our customers promptly.',
      icon: <FaLeaf  />
    },

     {
      id: 3,  
      title:'Food Safety', 
      description: 'We prioritize food safety by adhering to strict hygiene standards, conducting regular quality checks, and ensuring proper storage and handling of all products.',
      icon: <FaShieldAlt />
    },

     {
      id: 4,  
      title:'Organic', 
      description: 'We offer a wide range of organic products that are grown without synthetic pesticides or fertilizers, promoting health and sustainability.',
      icon: <FaSeedling />
    }
]
