import React, { useState } from 'react'
import { assets, indiaLocations } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import {motion} from 'motion/react'

const Hero = () => {

    const [pickupLocation, setPickupLocation] = useState('')

    const {pickupDate, setPickupDate, returnDate, setReturnDate, navigate} = useAppContext()

    const handleSearch = (e)=>{
        e.preventDefault()
        navigate('/bikes?pickupLocation=' + pickupLocation + '&pickupDate=' + pickupDate + '&returnDate=' + returnDate)
    }

  return (
    <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    className='min-h-screen flex flex-col items-center justify-center gap-12 bg-light px-4 py-16 text-center'>

        <motion.h1 initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
        className='text-4xl md:text-5xl font-semibold'>Premium bikes on Rent</motion.h1>
      
      <motion.form
      initial={{ scale: 0.95, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}

       onSubmit={handleSearch} className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

        <div className='flex flex-col md:flex-row items-start md:items-center gap-6 md:ml-4'>
            <div className='flex w-full min-w-0 flex-col items-start gap-2 md:w-36'>
                <select required value={pickupLocation} onChange={(e)=>setPickupLocation(e.target.value)} className='w-full'>
                    <option value="">Pickup Location</option>
                    {indiaLocations.map(({name})=> <option key={name} value={name}>{name}</option>)}
                </select>
                <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation : 'Please select location'}</p>
            </div>
            <div className='flex w-full min-w-0 flex-col items-start gap-2 md:w-32'>
                <label htmlFor='pickup-date'>Pick-up Date</label>
                <input value={pickupDate} onChange={e=>setPickupDate(e.target.value)} type="date" id="pickup-date" min={new Date().toISOString().split('T')[0]} className='w-full text-sm text-gray-500' required/>
            </div>
            <div className='flex w-full min-w-0 flex-col items-start gap-2 md:w-32'>
                <label htmlFor='return-date'>Return Date</label>
                <input value={returnDate} onChange={e=>setReturnDate(e.target.value)} type="date" id="return-date" className='w-full text-sm text-gray-500' required/>
            </div>
            
        </div>
            <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className='flex h-12 max-w-full shrink-0 self-center items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 py-3 text-white hover:bg-primary-dull cursor-pointer md:self-auto md:mr-2'>
                <img src={assets.search_icon} alt="search" className='h-4 w-4 shrink-0 object-contain brightness-300'/>
                Search
            </motion.button>
      </motion.form>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className='relative w-full max-w-6xl overflow-hidden rounded-3xl bg-slate-900 text-left shadow-[0px_14px_35px_rgba(15,23,42,0.16)]'
            >
                    <img
                        src='https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=85'
                        alt='Modern motorcycle ready for rental'
                        className='h-64 w-full object-cover sm:h-80 lg:h-96'
                    />
                    <div className='absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/20 to-transparent' />
                    <div className='absolute bottom-7 left-7 max-w-xs text-white'>
                        <p className='text-xs font-semibold uppercase tracking-[0.18em] text-sky-200'>Ride your way</p>
                        <h2 className='mt-2 text-2xl font-semibold'>Find your next two-wheeler.</h2>
                        <p className='mt-2 text-sm text-white/80'>Reliable bikes, flexible pickup, and open roads waiting.</p>
                    </div>
            </motion.div>
    </motion.div>
  )
}

export default Hero
