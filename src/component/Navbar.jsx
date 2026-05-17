import { FaBars, FaSearch } from 'react-icons/fa'
import logo from '../assets/3.jpg'
const Navbar = () => {
  return (
    <div className=' flex justify-between w-full bg-amber-50 px-5 items-center'>
      <div> <img src={logo} className='h-30 w-auto transition duration-300 hover:scale-150 hover:rotate-3 ' /> </div>
      <div> <ul className='hidden lg:flex gap-12 items-center'>
        <li className='p-2 hover:bg-blue-300 hover:rounded-lg cursor-pointer hover:text-shadow-white'>HOME</li>
        <li className='p-2 hover:bg-blue-300 hover:rounded-lg cursor-pointer hover:text-shadow-white'>ABOUT</li>
        <li className='p-2 hover:bg-blue-300 hover:rounded-lg cursor-pointer hover:text-shadow-white'>CONTACT</li>
        <li className='p-2 hover:bg-blue-300 hover:rounded-lg cursor-pointer hover:text-shadow-white'>TESTIMONIOLS</li>
        </ul></div>
        <div className='relative hidden sm:flex justify-center items-center gap-2'><FaSearch  className='absolute left-3'/> <input type='text' placeholder='search here ... '  className='py-2 pl-10' /></div>
        <FaBars className='block lg:hidden'/>
    </div>
  )
}

export default Navbar
