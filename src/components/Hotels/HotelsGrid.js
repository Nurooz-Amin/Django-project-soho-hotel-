import React, { useState, useEffect } from 'react';
import HotelLoop from './HotelLoop';
import { useSelector } from 'react-redux';
import Spinner from '../Spinner/Spinner';

const HotelsGrid = () => {
    // Get filtered hotels from Redux state
    const { filtered } = useSelector(state => state.hotels);

    // Group hotels by place dynamically based on `filtered`
    const hotelsByPlace = filtered.reduce((acc, hotel) => {
        if (!acc[hotel.roomType]) {
            acc[hotel.roomType] = [];
        }
        acc[hotel.roomType].push(hotel);
        return acc;
    }, {});

    // State to track the number of hotels displayed for each place
    const [hotelsToShow, setHotelsToShow] = useState({});
    const [loading, setLoading] = useState(false);

    // Initialize hotelsToShow whenever `filtered` changes
    useEffect(() => {
        setLoading(true); // Show loading spinner
        const initialHotelsToShow = Object.keys(hotelsByPlace).reduce((acc, place) => {
            acc[place] = 3; // Show the first 3 hotels initially
            return acc;
        }, {});
        setHotelsToShow(initialHotelsToShow);

        // Set a timeout to hide the loading spinner after 0.7 seconds
        const timeoutId = setTimeout(() => setLoading(false), 700);

        // Cleanup timeout on component unmount
        return () => clearTimeout(timeoutId);
    }, [filtered]);

    // Handle the "Load More" button click
    const handleLoadMore = (place) => {
        setHotelsToShow((prev) => ({
            ...prev,
            [place]: prev[place] + 3, // Load 3 more hotels for the specified place
        }));
    };

    return (
        <div className="max-w-screen-xl mx-auto p-5 sm:p-10 md:p-16">
            <h2 className="text-center mb-8 text-3xl font-bold">Available Rooms</h2>

            {loading ? (
                <div className="flex w-full items-center justify-center">
                    <Spinner />
                </div>
            ) : filtered.length === 0 ? (
                <div className="flex w-full items-center justify-center text-gray-600 text-xl mt-10">
                    No hotels found
                </div>
            ) : (
                Object.entries(hotelsByPlace).map(([place, hotels]) => (
                    <div key={place} className="mb-10">
                        <h3 className="text-2xl font-semibold mb-6">{place}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-10">
                            {hotels.slice(0, hotelsToShow[place] || 3).map((hotel) => (
                                <HotelLoop key={hotel.id} hotel={hotel} />
                            ))}
                        </div>
                        {(hotelsToShow[place] || 3) < hotels.length && (
                            <button
                                onClick={() => handleLoadMore(place)}
                                className="mt-4 px-4 py-2 bg-[#b99470] text-white rounded border-2 border-transparent hover:bg-white hover:border-[#b99470] hover:text-[#b99470]"
                                >
                                Load More
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default HotelsGrid;
