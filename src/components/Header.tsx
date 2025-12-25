

export const Header = () => {
  return (
    <div>
      <header className='bg-[#EDE6DD]'>
        <nav className='py-6 md:py-10 mb-10 md:mb-20'>
          <div className="container mx-auto px-4">
            <div className='flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0'>
              <div>
                <img src="/Empathy.svg" alt="" />
              </div>
              <ul className='flex flex-wrap justify-center items-center gap-4 md:gap-9'>
                <li><a href="#">About</a></li>
                <li><a href="#">Learn</a></li>
                <li><a href="#">Partner</a></li>
                <li><a href="#">COVID-19</a></li>
              </ul>
            </div>
          </div>
        </nav>
        <div className="hero pb-20 md:pb-[274px]">
          <div className="container mx-auto px-4">
            <div className='flex flex-col-reverse lg:flex-row justify-between items-center gap-10 lg:gap-0'>
              <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
                <h1 className='text-3xl md:text-[48px] font-normal w-full max-w-[512px] mb-6 leading-tight'>Losing a loved one
                  is hard enough.</h1>
                <p className='text-base md:text-[18px] font-normal w-full max-w-[576px] text-[#1E1928CC]'>Empathy is here to help you with everything that comes next.
                  We guide and support you along your journey of loss, giving you the tools to navigate and prioritize every task.</p>
                <div className='bg-white rounded-[9999px] w-full max-w-[448px] py-2 px-3 mt-10 md:mt-[94px] flex justify-between'>
                  <button className='text-[#1E19283B]'>(222) 123-4512</button>
                  <button className='py-[10px] px-6 md:px-8 bg-black text-white text-[14px] rounded-[9999px] whitespace-nowrap'>Text Me the App</button>
                </div>
              </div>
              <div className="w-full max-w-[500px] lg:w-auto">
                <img src="/family.png" alt="" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}
