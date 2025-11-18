import '../../components/style.css';

const tests = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    title: `TEST ${i + 1}`,
    link: `/test/${i + 1}`
}));

const Index = () => {
  return (
    <div className='container'>
      <div className="flex flex-col gap-2">
        
        <div className='flex flex-col'>
          <h1 className='font-bold text-[25px] md:text-[35px]'>CD Online Exams</h1>
          <p className='w-[100%] md:w-[80%] xl:w-[70%] text-gray-700'>
All test materials are 100% authentic, ensuring the same high standards as the in-person IELTS exam. Candidate submissions are assessed with exceptional reliability, combining expert evaluation and secure technology to guarantee accuracy. The results processing is fully automated, enabling online test takers to instantly view their scores along with a detailed breakdown of their performance and personalised feedback to help them improve.          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-1 md:gap-2 mt-4">
          {tests.map(test => (
  <a
    key={test.id}
    href={test.link}
    className="relative h-60 md:h-80 rounded-xl overflow-hidden group cursor-pointer"
  >
    <img
      src="/images/test.avif"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 blur-sm"
      alt={test.title}
    />

    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition duration-500"></div>

    <div className="absolute inset-0 flex items-center justify-center text-white text-[25px] sm:text-[30px] font-bold">
      {test.title}
    </div>
  </a>
))}

        </div>

      </div>
    </div>
  );
};

export default Index;
