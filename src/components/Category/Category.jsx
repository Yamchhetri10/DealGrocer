import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruit-and-vegetables.jpg'
import DairyCat from '../../assets/dairy-and-eggs.webp'
import seafoodCat from '../../assets/meat-and-seafood.webp'
import Button from '../Button/Button'

const Category = () => {

    const renderCards = category.map(card => {
        return (

            <div className='flex-1 basis-[300px]'key={card.id}>
                {/* Card image */}
                <div className='w-full min-h-[30vh] relative -mb-10'>
                    <img src={card.image} className='absolute bottom-0'/>
                </div>

                {/* Card content */}

                <div className='bg-zinc-100 pt-17 p-8 rounded-xl'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9'>{card.description}</p>
                    <Button content="Show" />


                </div>
            </div>
        )

    })
    return (
        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20 '>
                <Heading highlight="Shop" heading='by Category' />

                {/* Category list */}
                <div className='flex flex-warp gap-10 md:mt-15 mt-10'>
                    {renderCards}
                </div>
            </div>

        </section>
    )
}

export default Category

const category = [
    {
        id: 1,
        name: 'Fruits & Vegetables',
        description: 'Fruits and vegetables are natural, nutrient-rich foods that provide essential vitamins, minerals, fiber, and antioxidants for maintaining good health.',
        image: FruitsCat
    },

    {
        id: 2,
        name: 'Dairy & Milk',
        description: 'Dairy and milk provide essential nutrients like calcium, protein, and vitamins that support strong bones, teeth, and overall body health.',
        image: DairyCat
    },

    {
        id: 3,
        name: 'Meat & Seafood',
        description: 'Meat and seafood are protein-rich foods that supply essential nutrients like iron, omega-3 fatty acids, and vitamins crucial for growth and overall health.',
        image: seafoodCat
    }
]
