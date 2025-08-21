import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHotelById } from '../../state/action-creators/index';
import { useParams, useNavigate } from 'react-router-dom'; // Add useHistory for navigation

const HotelDetails = () => {
    const { id } = useParams(); // Get the hotel ID from the URL
    const dispatch = useDispatch();
    const history = useNavigate(); // Hook for navigation

    const [mainImage, setMainImage] = useState("");

    const { hotel, loading, error } = useSelector(state => state.getReducer);

    useEffect(() => {
        dispatch(fetchHotelById(id)); 
    }, [dispatch, id]);

    useEffect(() => {
        if (hotel && hotel.img.length > 0) {
            setMainImage(hotel.img[0]);
        }
    }, [hotel]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div className="text-red-500">Error: {error}</div>;
    }

    if (!hotel) {
        return <div className="text-gray-500">Hotel not found</div>;
    }

    const handleImageClick = (image) => {
        setMainImage(image);
    };

    const handleBookNowClick = () => {
        // Redirect to checkout page
        history(`/checkout/${id}`);
    };

    return (
        <div className="mt-[120px] px-[60px] py-6">
            <div className="flex space-x-10">
                {/* Left div for the image */}
                <div className="flex-1">
                    <img
                        src={`../../${mainImage}`}
                        alt="himage"
                        className="w-full h-[400px] mb-4 rounded-lg object-cover"
                    />
                    <p className='text-2xl font-semibold mb-4'>Related Images</p>
                    <div className="flex flex-wrap gap-2">
                        {hotel.img.slice(1).map((image, index) => (
                            <img
                                key={index}
                                src={`../../${image}`}
                                alt={`hm ${index + 1}`}
                                className="w-[120px] h-[120px] mr-2 mb-2 cursor-pointer rounded-lg transition-all duration-200 hover:border-2 hover:border-gray-800"
                                onClick={() => handleImageClick(image)}
                            />
                        ))}
                    </div>
                </div>

                {/* Right div for hotel details */}
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl font-bold text-gray-800 mb-6">{hotel.name}</h1>
                    <div className="space-y-2">
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Address:</strong> {hotel.address}</p>
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Location:</strong> {hotel.place}</p>
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Offer:</strong> {hotel.offer}</p>
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Room Details:</strong> {hotel.roomDetails.join(", ")}</p>
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Price:</strong> {hotel.price} INR</p>
                        <p className="text-1xl text-gray-700"><strong className="font-semibold text-gray-900">Room Seats:</strong> {hotel.roomSeats}</p>

                        <div className='py-5'>
                            <button
                                className="bg-[#b99470] text-white px-[50px] py-2 text-lg font-[300] hover:bg-[#b99470]/80 transition"
                                onClick={handleBookNowClick} // Add this handler to navigate to checkout
                            >
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HotelDetails;
