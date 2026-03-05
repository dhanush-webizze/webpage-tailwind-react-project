import React from 'react'
import Header from '../Components/Header'
import Container3 from '../assets/Container3.png'
import image1 from '../assets/image1.png'
import Footer from '../Components/Footer'
import { Navigate } from 'react-router-dom'


const HomePage = () => {

  Navigate('/About')
  return (
    <div>
      <div className='sticky top-0 backdrop-blur-md'>
        <Header />
      </div>
      <img className='w-full h-150 sm:h-75 md:h-100 lg:h-187.5 object-cover' src={Container3} alt="Container3" />

      <div className='flex flex-row p-5'>
        <div>
          <h1 className='text-3xl font-bold mt-3 tracking-wider'>About Edufynd</h1>
          <h2 className='text-xl font-bold  leading-snug mt-3 tracking-wider'>Study Abroad <span className='text-orange-500'>Made Easy With</span> Easy  Edufynd </h2>
          <p className='text-sm leading-snug mt-5 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat ratione sit recusandae molestiae<br />
            sit amet consectetur adipisicing elit.sit amet consectetur adipisicing elit. Quaerat ratione sit recusandae molestiae<br />
            sit amet consectetur adipisicing elit. Quaerat ratione sit recusandae molestiae amet consectetur adipisicing elit. Quaerat ratione sit recusandae molestiae<br />
            sit amet consectetur adipisicing elit.sit amet consectetur adipisicing elit. Quaerat ratione sit recusandae molestiae<br />sit amet consectetur adipisicing elit. Quaerat ratione sit recusandae
            molestiaeQuaerat ratione sit recusandae molestiaeminus?
            Sunt magnam eos dolores necessitatibus quibusdam harum blanditiis placeat totam. Qui, porro! Possimus tenetur repellendus aperiam modi rem alias
            <br />debitis culpa ad exercitationem, excepturi amet labore ab placeat porro cupiditate unde dicta sequi velit. Assumenda, dignissimos!</p>
        </div>
        <img className='' src={image1} alt="image1" />
      </div>

      <div className='bg-black/90 text-white px-3 py-3 '>
        <Footer />
      </div>

    </div>
  )
}

export default HomePage