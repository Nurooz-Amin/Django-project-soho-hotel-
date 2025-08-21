import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { bindActionCreators } from "redux";
import { actionCreators } from "../../state/index";
import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main CSS
import "react-date-range/dist/theme/default.css"; // Theme CSS

const roomTypes = [
    "Single Room",
    "Double Room",
    "Twin Room",
    "Suite",
    "Deluxe Room",
    "Executive Room",
    "Family Room",
    "Presidential Suite",
    "Studio",
    "Bungalow",
    "Cabana",
    "Penthouse",
    "Junior Suite",
    "Queen Room",
    "King Room",
];

const SearchHotels = () => {
    const [bookingDetails, setBookingDetails] = useState({
        roomType: "",
        guests: "1", // Default guest value
    });

    // Default frozen range
    const defaultStartDate = new Date("2024-01-01");
    const defaultEndDate = new Date("2024-01-05");

    const [dateRange, setDateRange] = useState([
        {
            startDate: defaultStartDate,
            endDate: defaultEndDate,
            key: "selection",
        },
    ]);

    const [showDatePicker, setShowDatePicker] = useState(false);

    const dispatch = useDispatch();
    const { searchHotels } = bindActionCreators(actionCreators, dispatch);

    const guests = ["1", "2", "3", "4", "5"];

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setBookingDetails((prevDetails) => ({
            ...prevDetails,
            [name]: value,
        }));
    };

    const handleSearch = () => {
        searchHotels({
            ...bookingDetails,
            fromDate: dateRange[0].startDate.toISOString().split("T")[0], // Format as YYYY-MM-DD
            toDate: dateRange[0].endDate.toISOString().split("T")[0],
        });
    };

    return (
        <div className="w-full flex flex-col sm:flex-col md:flex-row md:space-x-4 bg-white text-black items-center">
            {/* Guests Select */}
            <div className="w-full sm:w-full md:w-1/3 flex flex-col items-start lg:ps-4 lg:p-0 md:p-0 md:ps-4 p-4">
                <label className="text-black font-[400]">Guests</label>
                <select
                    name="guests"
                    value={bookingDetails.guests}
                    onChange={handleInputChange}
                    className="p-3 w-full border border-[#b99470] shadow-lg focus:outline-none focus:ring-2 focus:"
                >
                    <option value="">Select guests</option>
                    {guests.map((guest, index) => (
                        <option key={index} value={guest}>
                            {guest} Guest{guest > 1 ? "s" : ""}
                        </option>
                    ))}
                </select>
            </div>

            {/* Room Type Select */}
            <div className="w-full sm:w-full md:w-1/3 flex flex-col items-start lg:p-0 md:p-0 p-4">
                <label className="text-black font-[400]">Category</label>
                <select
                    name="roomType"
                    value={bookingDetails.roomType}
                    onChange={handleInputChange}
                    className="p-3 w-full border border-[#b99470] shadow-lg focus:outline-none focus:ring-2 focus:"
                >
                    <option value="">Luxury</option>
                    {roomTypes.map((type, index) => (
                        <option key={index} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>

            {/* Date Range Picker */}
            <div className="w-full sm:w-full md:w-1/2 flex flex-col items-start lg:p-0 md:p-0 p-4">
                <label className="text-black font-[400]">Date Range</label>
                <div className="relative w-full">
                    <input
                        type="text"
                        value={`${dateRange[0].startDate.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                        })} - ${dateRange[0].endDate.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                        })}`}
                        readOnly
                        onClick={() => setShowDatePicker((prev) => !prev)}
                        className={`p-3 w-full border border-[#b99470] shadow-lg focus:outline-none focus:ring-2 focus:ring-[#b99470] cursor-pointer bg-white`}
                    />

                    {showDatePicker && (
                        <div
                            className="absolute top-full left-0 bg-white shadow-lg p-4"
                            style={{ zIndex: 9999 }}
                        >
                            <DateRange
                                editableDateInputs={true} // Allow updating dates
                                onChange={(item) => {
                                    setDateRange([item.selection]); // Update dates
                                    setShowDatePicker(false); // Automatically close picker after selection
                                }}
                                moveRangeOnFirstSelection={false}
                                ranges={dateRange}
                                minDate={new Date("2024-01-01")} // Restrict selection to after 01-01-2024
                                maxDate={new Date("2024-12-31")} // Restrict to a maximum range
                                rangeColors={["#b99470"]} // Customize colors
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Search Button */}
            <div className="w-full sm:w-full md:w-1/3 h-full">
                <button
                    className="bg-[#b99470] hover:bg-[#b99470] px-7 py-14 w-full text-lg text-white flex-grow"
                    onClick={handleSearch}
                >
                    Search
                </button>
            </div>
        </div>
    );
};

export default SearchHotels;
