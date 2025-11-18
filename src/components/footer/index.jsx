import { NavLink } from 'react-router-dom'
import '../style.css'
import Ielts from '/favicon.ico'

const Index = () => {
  return (
   <div className='container'>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
    
    <div className="flex flex-col gap-1 sm:place-self-start">
      <img src={Ielts} alt="Ielts logo" className='w-[100px]'/>
      <p className='text-gray-700'>
Home to Uzbekistan's top IELTS instructors, with the highest number of 9.0 scorers and CELTA-certified teachers. We offer cutting-edge, student-centered IELTS preparation for all levels.

      </p>
    </div>

    <div className="flex flex-col gap-3 sm:place-self-end">
      <h1 className='text-[20px]'>Contacts</h1>
      <div className='flex flex-col gap-1'>
        <NavLink className={'underline text-gray-500'} to={'/'}>+998 91 123 45 67</NavLink>
        <NavLink className={'underline text-gray-500'} to={'https://t.me/Oloviddin_Muzaffarovich'}>Telegram</NavLink>
      </div>
    </div>

  </div><br /><hr /><br />
  <span className='text-[25px]'>Olovuddin Muzaffarovich</span>
</div>

  )
}

export default Index