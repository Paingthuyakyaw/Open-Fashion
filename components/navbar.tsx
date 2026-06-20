"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { IconSearch } from "@heroui/react"
import {Handbag} from "lucide-react"

const navItems = [
  { href: "/", label: "Home", exact: true },
  { href: "/", label: "Category" },
  { href: "/blog", label: "Blog" },
  { href: "/", label: "Our Story" },
  { href: "/", label: "Contact" },
]

function NavLink({
  href,
  label,
  exact,
}: {
  href: string
  label: string
  exact?: boolean
}) {
  const pathname = usePathname()
  const underlineRef = useRef<HTMLSpanElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  const isActive = exact
    ? pathname === href
    : href !== "/" && pathname.startsWith(href)

  useEffect(() => {
    const underline = underlineRef.current
    if (!underline) return

    if (isActive) {
      gsap.fromTo(
        underline,
        { width: "0%" },
        { width: "100%", duration: 0.45, ease: "power2.out" }
      )

      if (iconRef.current) {
        gsap.fromTo(
          iconRef.current,
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.35,
            delay: 0.2,
            ease: "back.out(1.7)",
          }
        )
      }
    } else {
      gsap.set(underline, { width: "0%" })
    }
  }, [isActive])

  return (
    <Link
      href={href}
      className={`relative px-1 text-sm uppercase tracking-[0.15em] transition-colors ${
        isActive ? "text-foreground" : "text-muted"
      }`}
    >
      {label}
      <span
        ref={underlineRef}
        className="absolute bottom-[-5px] z-40! left-0 h-px bg-secondary!"
        style={{ width: "0%" }}
      />
      {isActive && (
        <span
          ref={iconRef}
          className="absolute bottom-[-5px] left-1/2 z-40! -translate-x-1/2 translate-y-1/2"
          style={{ opacity: 0 }}
        >
          <Image src="/active-icon.png" alt="" width={8} height={8} />
        </span>
      )}
    </Link>
  )
}

const Navbar = () => {
  return (
   <div>
     <div className="container hidden  mx-auto md:flex items-center justify-between py-3">
      <h1 className=" hidden md:block">
        <Image src="/Logo.png" alt="logo" width={70} height={70} />
      </h1>
      <nav className=" hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <NavLink key={item.label} {...item} />
        ))}
      </nav>  
    </div>

        {/* mobile */}
    <div className=" px-4 py-3 flex md:hidden justify-between  items-center " >
      <div>
        <Image src="/menu.png" alt="logo" width={25} height={25} />
      </div>

      <div>
        <Image src="/Logo.png" alt="logo" width={70} height={70} />
      </div>

      <div className=" flex items-center gap-4 ">
      <IconSearch className=" size-5 "/>
      <Handbag className=" size-5 "/>
      </div>

    </div>
    
   </div>
  )
}

export default Navbar
