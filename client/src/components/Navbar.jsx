import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import {motion} from 'motion/react'

const Navbar = () => {

    const {setShowLogin, user, logout, isOwner, axios, setIsOwner} = useAppContext()

    const location = useLocation()
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const changeRole = async ()=>{
        try {
            const { data } = await axios.post('/api/owner/change-role')
            if (data.success) {
                setIsOwner(true)
                toast.success(data.message)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const isActive = (path) => location.pathname === path

  return (
    <motion.header
    initial={{y: -20, opacity: 0}}
    animate={{y: 0, opacity: 1}}
    transition={{duration: 0.5}}
    className="sticky top-0 z-50 px-4 pt-3 pb-2 md:px-8 lg:px-12">

        <nav className="glass-prism relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 text-gray-700 sm:rounded-full sm:px-6 md:px-8">
            <div className="glass-prism-shine" aria-hidden="true">
                <span />
            </div>

            <Link to='/' className="relative z-10 flex items-center gap-2" onClick={()=> setOpen(false)}>
                <motion.span whileHover={{scale: 1.05}} className="text-lg font-semibold tracking-tight text-gray-800">
                    My<span className="text-primary">Ride</span>
                </motion.span>
            </Link>

            <div className={`relative z-10 max-sm:fixed max-sm:inset-x-4 max-sm:top-20 max-sm:h-auto max-sm:rounded-3xl max-sm:border max-sm:border-white/50 max-sm:p-5 max-sm:shadow-xl glass-prism-menu flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-7 transition-all duration-300 ${open ? "max-sm:translate-y-0 max-sm:opacity-100 max-sm:pointer-events-auto" : "max-sm:-translate-y-3 max-sm:opacity-0 max-sm:pointer-events-none"}`}>
                {menuLinks.map((link, index)=> (
                    <Link
                        key={index}
                        to={link.path}
                        onClick={()=> setOpen(false)}
                        className={`relative text-sm font-medium transition-colors ${isActive(link.path) ? "text-primary" : "text-gray-600 hover:text-gray-900"}`}
                    >
                        {link.name}
                        {isActive(link.path) && (
                            <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400" />
                        )}
                    </Link>
                ))}

                <div className='hidden lg:flex items-center text-sm gap-2 rounded-full border border-white/60 bg-white/35 px-3 max-w-56 shadow-inner'>
                    <input type="text" className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500" placeholder="Search bikes"/>
                    <img src={assets.search_icon} alt="search" />
                </div>

                <div className='flex max-sm:w-full max-sm:flex-col items-start sm:items-center gap-3 sm:gap-4'>

                    {isOwner && (
                        <button onClick={()=> { setOpen(false); navigate('/owner') }} className="cursor-pointer text-sm font-medium text-gray-700 hover:text-primary transition-colors">Dashboard</button>
                    )}

                    <button
                        onClick={()=> { setOpen(false); isOwner ? navigate('/owner/add-bike') : changeRole() }}
                        className="cursor-pointer px-6 py-2 rounded-full text-sm font-medium border border-white/70 bg-white/45 hover:bg-white/70 transition-all"
                    >
                        List
                    </button>

                    <button onClick={()=> { setOpen(false); user ? logout() : setShowLogin(true) }} className="cursor-pointer px-7 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-full text-sm font-medium shadow-[0_8px_20px_rgba(37,99,235,0.28)]">{user ? 'Logout' : 'Login'}</button>
                </div>
            </div>

            <button className='relative z-10 sm:hidden cursor-pointer rounded-full border border-white/60 bg-white/40 p-2' aria-label="Menu" onClick={()=> setOpen(!open)}>
                <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
            </button>
        </nav>
      
    </motion.header>
  )
}

export default Navbar
