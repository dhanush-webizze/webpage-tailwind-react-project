import { useNavigate } from 'react-router-dom'
import logo2 from '../assets/logo2.png'

const Footer = () => {
 const navigate = useNavigate();


  return (
    <div className='bg p-10 flex flex-row gap-50 '>
      <div className='max-w-xl mx-auto mt-10 text-center' >
        <img src={logo2} alt="logo2" className='w-28 h-6 mt-2' />
        <p className=' text-white font-normal text-xs leading-relaxed '>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Atque sapiente accusamus eum suscipit! Repudi?</p>
      </div>

      <div className='max-w-xl mx-auto mt-10 text-center'>
        <h3 
        onClick={()=> navigate('/About')}
        className='text-orange-400 text-1xl font-semibold mb-4 cursor-pointer'>About</h3>
        <p className='text-white  text-sm font-normal leading-relaxed'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Numquam  aperiam?</p>
      </div>

      <div className="max-w-xl  mx-auto mt-10 text-center">
        <h3
        onClick={()=>navigate('/Contact')}
         className="text-orange-400 text-sm font-semibold mb-4 cursor-pointer">
          Contact
        </h3>

        <p className="text-white text-sm  font-normal leading-relaxed">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          Deleniti sit obcaecati.
        </p>
      </div>
    </div>

  )
}

export default Footer