import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const HomeBottomText = () => {

  return (
    <div className='font-[font2] flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8 w-full'>
      <p className='absolute w-[80vw] lg:w-[17vw] right-0 lg:right-20 bottom-28 lg:bottom-72 font-[font1] text-xs lg:text-lg leading-tight lg:leading-relaxed'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.
      </p>
      <div className='border-2 lg:border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] h-16 lg:h-44 flex items-center px-6 lg:px-14 border-white rounded-full uppercase transition-all duration-300 hover:scale-105 hover:shadow-xl bg-black/40'>
        <Link className='text-2xl lg:text-[6vw] mt-2 lg:mt-6' to='/projects'>Projects</Link>
      </div>
      <div className='border-2 lg:border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] h-16 lg:h-44 flex items-center px-6 lg:px-14 border-white rounded-full uppercase transition-all duration-300 hover:scale-105 hover:shadow-xl bg-black/40'>
        <Link className='text-2xl lg:text-[6vw] mt-2 lg:mt-6' to='/agence'>agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText