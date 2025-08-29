import { useGSAP } from '@gsap/react'
import ProjectCard from '../components/projects/ProjectCard'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useRef, useEffect } from 'react'


const Projects = () => {

  const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  }]


  gsap.registerPlugin(ScrollTrigger)

  const headingRef = useRef(null)

  useGSAP(function () {
    // Animate project cards with scale, opacity, and stagger on scroll
    gsap.from('.hero', {
      opacity: 0,
      scale: 0.92,
      y: 60,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 90%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  useEffect(() => {
    // Animate heading on mount
    if (headingRef.current) {
      headingRef.current.style.opacity = 0
      headingRef.current.style.transform = 'translateY(40px)'
      setTimeout(() => {
        headingRef.current.style.transition = 'opacity 1.2s cubic-bezier(.77,0,.18,1), transform 1.2s cubic-bezier(.77,0,.18,1)'
        headingRef.current.style.opacity = 1
        headingRef.current.style.transform = 'translateY(0)'
      }, 200)
    }
  }, [])

  return (
    <div className='lg:p-8 p-3 mb-[100vh]'>
      <div className='pt-[30vh] lg:pt-[45vh]'>
        <h2
          ref={headingRef}
          className='font-[font2] text-[10vw] lg:text-[7vw] uppercase text-center lg:text-left transition-all duration-500'
        >
          Projets
        </h2>
      </div>
      <div className='lg:mt-10 mt-6 lol grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {projects.map(function (elem, idx) {
          return (
            <div key={idx} className='hero w-full h-[60vw] lg:h-[32vw] flex flex-col lg:flex-row gap-4 transition-all duration-500'>
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Projects