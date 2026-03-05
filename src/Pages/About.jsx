import React from 'react'
import Header from '../Components/Header'
import bgimage from '../assets/bgimage.png'
import Overlay from '../assets/Overlay.png'
import Footer from '../Components/Footer'
import { Navigate } from 'react-router-dom'

const About = () => {

  Navigate('/Contact')
  return (

    <div>
      <div className="sticky top-0 z-50 bg-white/30 backdrop-blur-md">
        <Header />
      </div>
      <img src={bgimage} alt="bg-image" />

      {/* Main Section */}
      <div className="-mt-60 px-10 flex justify-between">

        {/* LEFT SIDE */}
        <div className="max-w-2xl">
          <h3 className="text-lg font-semibold mb-3">
            About Edufynd
          </h3>

          <p className="text-3xl font-bold tracking-wider leading-snug">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Nemo error amet atque sunt odit id, duci.
          </p>
        </div>

        {/* RIGHT CORNER */}
        <div className="text-orange-600 " >
          <h1 className="text-8xl font-bold   font-helvetica">
            14 +
          </h1>
          <h3 className="text-md tracking-widest">
            YEARS OF EXPERIENCE
          </h3>
        </div>

      </div>
      <img className="w-400 p-10 mt-3" src={Overlay} alt="Overlay" />

      <div className='px-10 mt-5'>
        <h1 className='text-orange-500 font-bold text-4xl'>Study Abroad <span className='text-black'>Made Easy With</span> Using Edufynd</h1>
        <p className='text-gray-400 text-sm mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab reiciendis nesciunt, illo doloremque ipsum cupiditate esse? Adipisci voluptate, sed blanditiis laudantium id deserunt culpa quam aut cumque nesciunt facilis voluptates fugiat consequatur aliquam, error pariatur natus itaque nisi corrupti. Eos asperiores quas nisi? Dolorem voluptatem reprehenderit ullam eum fugiat doloremque veniam odio sed culpa voluptates non facilis ipsa, numquam tempore nesciunt. Inventore, ea distinctio blanditiis vitae, magni quaerat deserunt laudantium earum suscipit voluptatem reprehenderit fugit aut. Ipsum soluta illo modi atque mollitia impedit optio tempore dignissimos temporibus, earum ex? Consectetur molestias provident voluptatum, illo voluptas facilis temporibus at ratione alias.</p>
        <p className='text-gray-400 text-sm mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut dolor dolore fuga, totam est harum a fugiat laudantium asperiores omnis facilis animi voluptatibus illum veritatis id! Natus odio doloribus et facilis nam! Dolores blanditiis asperiores expedita dolor inventore? Assumenda dolor culpa amet quasi nam, similique maxime eius hic eligendi nulla. </p>
      </div>

      <div className=' mt-5 flex flex-row justify-around  border border-amber-50 px-10 py-10'>
        <div className='px-2 py-3 text-sm'>
          <h1 className='underline-offset-1 text-lg font-normal decoration-orange-500 '>Our Vision</h1>
          <p className='text-gray-400  leading-snug '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae repellendus eligendi consequatur adipisci maiores! Velit aspernatur temporibus beatae omnis ad distinctio laudantium pariatur quibusdam repellat reiciendis animi libero magni ?</p>
        </div>
        <div className='px-2 py-3 text-sm'>
          <h1 className='underline-offset-1 text-lg font-normal decoration-orange-500 '>Our Vision</h1>
          <p className='text-gray-400  leading-snug '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae repellendus eligendi consequatur adipisci maiores! Velit aspernatur temporibus beatae omnis ad distinctio laudantium pariatur quibusdam repellat reiciendis animi libero magni ?</p>
        </div>
      </div>

      <footer className="bg-black/90 text-white px-10 py-6">
        <Footer />
      </footer>
    </div>
  )
}

export default About