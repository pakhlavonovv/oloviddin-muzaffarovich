import '../../components/style.css'
import Image from '/favicon.ico'

const Index = () => {
  return (
    <div className='container'>
      <div className="flex justify-between items-center">
        <img src={Image} alt="Ielts" className='w-[100px] md:w-[130px]'/>
        <div>
          <h1>ONLINE PRACTICE TEST</h1>
        </div>
      </div>
    </div>
  )
}

export default Index