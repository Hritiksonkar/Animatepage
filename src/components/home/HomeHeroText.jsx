import React, { useEffect, useRef } from 'react'
import Video from './Video'

const HomeHeroText = () => {
    const heroRef = useRef(null)
    useEffect(() => {
        if (heroRef.current) {
            heroRef.current.style.opacity = 0
            heroRef.current.style.transform = 'translateY(40px)'
            setTimeout(() => {
                heroRef.current.style.transition = 'opacity 1.2s cubic-bezier(.77,0,.18,1), transform 1.2s cubic-bezier(.77,0,.18,1)'
                heroRef.current.style.opacity = 1
                heroRef.current.style.transform = 'translateY(0)'
            }, 200)
        }
    }, [])
    return (
        <div ref={heroRef} className='font-[font1] mt-32 lg:mt-0 pt-5 text-center'>
            <div className='text-[12vw] lg:text-[9vw] flex justify-center items-center uppercase leading-[10vw] lg:leading-[8vw]'>
                L'étincelle
            </div>
            <div className='text-[12vw] lg:text-[9vw] flex justify-center items-start uppercase leading-[10vw] lg:leading-[8vw]'>
                qui
                <div className='h-[7vw] w-[16vw] rounded-full -mt-3 overflow-hidden mx-2'>
                    <Video />
                </div>
                génère
            </div>
            <div className='text-[12vw] lg:text-[9vw] flex justify-center items-center uppercase leading-[10vw] lg:leading-[8vw]'>
                la créativité
            </div>
        </div>
    )
}

export default HomeHeroText