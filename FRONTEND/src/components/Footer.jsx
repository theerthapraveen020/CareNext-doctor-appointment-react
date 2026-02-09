import React from 'react'


const Footer = () => {
  return (
    
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

        {/* -----left-section----- */}
        <div>
           <div  className='flex items-center gap-2 w-44 cursor-pointer'>
  <img src="/favicon.png" alt="CareNext logo" className="w-10 h-10" />
  <h1 className="text-sky-500 font-bold text-xl">CareNext</h1>
  </div>
  <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem quod vero autem error. Itaque voluptates cum iusto, ex quo optio asperiores modi. Eius pariatur velit eligendi praesentium nulla earum perferendis?</p>
        </div>
           {/* -----Center-section----- */}
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>Home</li>
                <li>About us </li>
                <li>Contact us</li>
                <li>Privacy policy</li>
            </ul>
            
        </div>

           {/* -----Right-section----- */}
        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+919087654321</li>
                <li>carenext@gmail.com</li>
            </ul>
        </div>


      </div>

     {/* ---------Copyright text------ */}
      <div>
   <hr />
 <p className='py-5 text-sm text-center'>Copyright 2026@ CareNext -All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
