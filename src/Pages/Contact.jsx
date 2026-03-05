import React, { useState } from 'react'
import Header from '../Components/Header'
import Background from '../assets/Background.png'
import Layer1 from '../assets/Layer1.png'
import Email from '../assets/email.png'

const Contact = () => {

  const [fname, setFname] = useState("")
  const [lname, setLname] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = () =>{
    if(!fname ||!lname ||!email ||!phone ||!subject ||!message ){
      alert("Fill all the required fields!");
    } return;
  }




  return (
    <div>
      <div className='sticky top-0 backdrop-blur-md'>
        <Header />
      </div>
      <img src={Background} alt="Background" />
      <div>
        <div className='p-10 mt-5 flex'>
          <div>
            <div>
              <h1 className='text-2xl font-bold text-black'>Contact Us Today - We're  Ready To Help</h1>
              <p className='text-sm mt-3'>Lorem ipsum, dolor sit amet consectetur adipisicing elit.<br /> Quaerat nam magnam, nisi unde modi voluptate sunt laudantium incidunt quam? Adipisci.</p>
            </div>

            <div className='flex justify-start mt-15 gap-15'>
              <div className='text-sm font-normal'>
                <img className='w-10 h-10' src={Layer1} alt="Layer1" />
                <h4>Give us a call</h4>
                <h3>+91 9790999879</h3>
              </div>
              <div className='text-sm font-normal'>
                <img className='w-10 h-10' src={Email} alt="Email" />
                <h4>Send a mail</h4>
                <h3>cv@incruit.com</h3>
              </div>
            </div>
          </div>

          <div className="mt-2 border border-gray-300 px-10 py-8 rounded-lg shadow-md  max-w-4xl mx-auto ">

            <h2 className="text-black font-bold text-xl mb-3">
              Let's Connect
            </h2>

            <p className="text-sm text-gray-500 mb-6">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Enter your first name"
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              />

              <input
                type="text"
                placeholder="Enter your last name"
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              />

              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              />

              <input
                type="tel"
                placeholder="Enter your phone number"
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              />

              <input
                type="text"
                placeholder="Subject"
                className="col-span-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              />

              <textarea
                placeholder="Message"
                rows="4"
                className="col-span-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 "
              ></textarea>

              
                <button onClick={handleSubmit} className=' px-30 py-2 border-gray-300 rounded-md bg-orange-500 hover:bg-orange-600 text-white'>Submit</button>
              
            </div>

          </div>

        </div>
      </div>






    </div>


  )
}

export default Contact