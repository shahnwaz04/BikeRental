import React from 'react'
import { indiaLocations } from '../assets/assets'

const LocationMap = ({ location }) => {
    const selectedLocation = indiaLocations.find(({name}) => name === location)
    const latitude = selectedLocation?.lat ?? 22.5
    const longitude = selectedLocation?.lon ?? 79
    const zoom = selectedLocation ? 7 : 5
    const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 3}%2C${latitude - 3}%2C${longitude + 3}%2C${latitude + 3}&layer=mapnik${selectedLocation ? `&marker=${latitude}%2C${longitude}` : ''}`
    const openMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`

    return (
        <section className='w-full max-w-7xl mx-auto mt-10 px-6 md:px-16 lg:px-24 xl:px-32'>
            <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-4'>
                <div>
                    <p className='text-sm font-medium text-primary'>Pickup area</p>
                    <h2 className='text-2xl font-semibold text-gray-800'>
                        {selectedLocation ? `${selectedLocation.name} bike locations` : 'Bike locations across India'}
                    </h2>
                    <p className='text-sm text-gray-500 mt-1'>Map location for the area selected in your search.</p>
                </div>
                <a href={openMapUrl} target='_blank' rel='noreferrer' className='text-sm font-medium text-primary hover:underline'>
                    Open larger map
                </a>
            </div>
            <div className='overflow-hidden rounded-2xl border border-borderColor bg-gray-100 shadow-sm'>
                <iframe
                    title={selectedLocation ? `${selectedLocation.name} bike pickup map` : 'India bike pickup map'}
                    src={mapUrl}
                    className='h-72 md:h-96 w-full border-0'
                    loading='lazy'
                />
            </div>
        </section>
    )
}

export default LocationMap