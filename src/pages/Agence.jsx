import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef, useEffect } from 'react'

const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)
  const headingRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  useGSAP(function () {

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: 'top 28%',
        end: 'top -70%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })


  // Fade-in and scale animation for heading and image on mount
  useEffect(() => {
    if (headingRef.current) {
      headingRef.current.style.opacity = 0
      headingRef.current.style.transform = 'scale(1.08)'
      setTimeout(() => {
        headingRef.current.style.transition = 'opacity 1.2s cubic-bezier(.77,0,.18,1), transform 1.2s cubic-bezier(.77,0,.18,1)'
        headingRef.current.style.opacity = 1
        headingRef.current.style.transform = 'scale(1)'
      }, 200)
    }
    if (imageDivRef.current) {
      imageDivRef.current.style.opacity = 0
      imageDivRef.current.style.transform = 'scale(1.05)'
      setTimeout(() => {
        imageDivRef.current.style.transition = 'opacity 1.2s cubic-bezier(.77,0,.18,1), transform 1.2s cubic-bezier(.77,0,.18,1)'
        imageDivRef.current.style.opacity = 1
        imageDivRef.current.style.transform = 'scale(1)'
      }, 350)
    }
  }, [])

  return (
    <div className='parent'>
      <div id='page1' className='py-1'>
        <div
          ref={imageDivRef}
          className='absolute overflow-hidden h-[40vw] lg:h-[20vw] rounded-xl lg:rounded-3xl w-[70vw] lg:w-[15vw] top-16 lg:top-96 left-1/2 lg:left-[30vw] -translate-x-1/2 transition-all duration-300 hover:scale-105 hover:shadow-2xl'
        >
          <img
            ref={imageRef}
            className='h-full object-cover w-full transition-transform duration-300 hover:scale-110'
            src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg"
            alt=""
          />
        </div>
        <div className='relative font-[font2]'>
          <div className='mt-[30vh] lg:mt-[55vh]'>
            <h1
              ref={headingRef}
              className='text-[14vw] lg:text-[8vw] text-center uppercase leading-[12vw] lg:leading-[7vw] transition-all'
            >
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className='lg:pl-[40%] lg:mt-20 mt-4 p-3'>
            <p className='lg:text-4xl text-base leading-tight lg:leading-snug'>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>
      <div id='page2' className="h-screen">

      </div>
    </div>
  )
}

export default Agence