import { Button } from '@heroui/react'
import Image from 'next/image'

const HeroSection = () => {
  return (
    <section className="relative ">
    <div className="h-[500px] hidden items-center md:grid grid-cols-2 overflow-hidden container mx-auto">
    <div className=' flex flex-col gap-10' >
      <h2 className=' text-5xl font-bold  text-label'>LUXURY Fashion & Accessories</h2>
      <p className=' text-neutral-700 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur veniam, hic, nobis omnis sint at doloribus neque ut odio nisi molestias consectetur, quibusdam debitis similique ea illo commodi eaque deserunt.</p>
      <Button className={" relative z-50"} >EXPLORE COLLECTION</Button>
      </div>
      <div className="w-full flex justify-center items-end">
        <Image
        src="/home/laptop-hero.png"
          alt="hero-image"
          width={400}
          height={400}
          className="relative z-0"
        />
      </div>
    </div>

    {/* mobile */}
    <div className='md:hidden relative'>
      <Image
        src="/home/laptop.png"
        alt="hero-image"
        width={400}
        height={400}
        className="relative z-0"
      />
      <div className=' top-1/3 space-y-2 px-4 italic absolute' >
        <h2 className=' text-4xl font-semibold tracking-wide ml-4   text-label/80'>LUXURY</h2>
        <h2 className=' text-4xl font-semibold tracking-wide ml-8 uppercase   text-label/80'>Fashion</h2>
        <h2 className=' text-4xl font-semibold tracking-wide  ml-4  uppercase text-label/80'>&Accessories</h2>
      </div>

      <div className=' absolute bottom-10 left-1/2 -translate-x-1/2' >
        <Button className={" relative z-50 bg-black/40 rounded-full"} >EXPLORE COLLECTION</Button>
      </div>
    </div>

    <div
        aria-hidden
        className="pointer-events-none hidden md:block absolute inset-x-0 bottom-0 z-10 h-[20%] bg-[linear-gradient(to_bottom,transparent_0%,rgba(255,255,255,0.5)_40%,var(--background)_100%)]"
      />
    </section>
  )
}

export default HeroSection