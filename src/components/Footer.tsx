

export default function Footer() {
  return (
    <footer>
      <section className='pt-20 md:pt-[380px] relative bottom-0 md:bottom-[368px] bg-[#FFD394] pb-20 md:pb-[150px]'>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-0">
            <div>
              <h2 className='text-3xl md:text-[48px] font-[700]'>How it works</h2>
            </div>
            <div>
              <div className='pt-[16px] text-[#1E1928CC] mb-8'>
                <div>
                  <h2 className='text-[17px] font-[700] text-[#1E1928] mb-2'>Download the app.</h2>
                  <p className='font-normal text-[16px] w-full max-w-[502px]'>Download Empathy to your iPhone or Android device. Sign up to get started.</p>
                </div>
              </div>
              <div className='pt-[16px] text-[#1E1928CC] mb-8'>
                <div>
                  <h2 className='text-[17px] font-[700] text-[#1E1928] mb-2'>Get comprehensive guidance and support.</h2>
                  <p className='font-normal text-[16px] w-full max-w-[502px]'>Download Empathy to your iPhone or Android device. Sign up to get started.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container mx-auto px-4">
        <section className='pb-[50px] flex flex-col md:flex-row justify-between items-center gap-6 md:gap-0'>
          <ul className='flex gap-[18px] items-center'>
            <li><a href="#">Company</a></li>
            <li><a href="#">Resources</a></li>
          </ul>
          <div className='flex flex-col md:flex-row gap-4 items-center'>
            <div>
              <button className='py-[10px] px-8 bg-black text-white text-[14px] rounded-[9999px]'>Subscribe to Our Newsletter</button>
            </div>
            <img src="/logos.svg" alt="" />
          </div>
        </section>
      </div>
    </footer>
  )
}
  