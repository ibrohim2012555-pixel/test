

export const MainContent = () => {
  return (
    <main className='relative bottom-0 md:bottom-[200px] z-1 mt-10 md:mt-0'>
      <div className="container mx-auto px-4">
        <div className="w-full min-h-[300px] md:h-[367px] bg-cover bg-center bg-no-repeat bg-[url(/public/MARS.png)] object-cover rounded-2xl md:rounded-none">
          <div className="container mx-auto px-4 h-full flex items-center justify-center">
            <div className='text-center py-10 md:py-22'>
              <h2 className='text-2xl md:text-[32px] font-bold text-white pb-4 md:pb-6'>
                Relief is near.
              </h2>
              <p className='text-base md:text-[18px] w-full max-w-[653px] m-auto font-[700] text-white pb-6 md:pb-8 px-4'>Empathy was created by a team of software developers, estate lawyers, designers, and grief experts who came together with the goal of helping you and your family better cope with the many aspects of loss.</p>
              <button className='border border-white text-white rounded-[999px] py-[10px] px-[20px] text-[14px] font-[700] hover:bg-white hover:text-black transition-colors'>Learn More</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
