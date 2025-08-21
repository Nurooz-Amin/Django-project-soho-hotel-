# Soho Hotel - Hotel Booking Website

Soho Hotel is a hotel booking website designed to support diverse booking scenarios. Users can book a hotel by filling in booking details such as name, email, phone, address, hotel choice, room type, and pricing. This website ensures a seamless and flexible booking experience.

![Screen Shot of App](public/screenshot1.png)

---

## Table of Contents
1. [UI Screenshots](#ui-screenshots)
2. [Getting Started](#getting-started)
   - [Prerequisites](#prerequisites)
3. [Run with Docker](#run-with-docker)
4. [Key Commands Reference](#key-commands-reference)
   - [Without Docker Compose](#without-docker-compose)
   - [With Docker Compose](#with-docker-compose)
5. [Features](#features)
6. [Booking Workflow](#booking-workflow)
7. [Additional Information](#additional-information)
   - [Booking Details](#booking-details)
   - [Booking Results](#booking-results)
   - [Time Frozen Information](#time-frozen-information)
8. [Deployment](#deployment)
9. [Run Prompt Generation Script](#run-prompt-generation-script)
10. [Usage](#usage)
11. [Testing](#testing)

---

## UI Screenshots

### Room Listing Page
![Room Listing](public/hotel-images/1.png)

### Room Details Page
![Details Page](public/hotel-images/2.png)

### Booking Page
![Booking Page](public/hotel-images/3.png)

---

## Getting Started

These instructions will help you set up the project on your local machine for development and testing.

### Prerequisites
- Node.js
- npm or yarn

### Installing

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Wombat-Offline-Website/soho-hotel.git
   ```

---

## Run with Docker

Before running the project with Docker, ensure that Docker is installed and the Docker daemon is running. Verify by running:
```bash
docker info
```
If Docker is not installed, follow [this guide to install Docker](https://docs.docker.com/get-docker/).

### Build and Run the Docker Container

1. **Build the Docker image**:
   ```bash
   docker buildx build --platform=linux/amd64 -f ./Dockerfile -t soho-hotel . --load
   ```

2. **Run the Docker container**:
   ```bash
   docker run -p 3000:80 soho-hotel
   ```

This will expose the application on port `3000` of your local machine.

### Access the Application
- Open your browser and go to [http://localhost:3000](http://localhost:3000).

### Stop the Containers
Stop the running containers with:
```bash
docker-compose down
```

---

## Key Commands Reference

### Without Docker Compose

1. **Build the Docker Image**:
   ```bash
   docker buildx build --platform=linux/amd64 -f ./Dockerfile -t soho-hotel . --load
   ```
2. **Run the Container**:
   ```bash
   docker run -p 3000:80 soho-hotel
   ```
3. **Check Running Containers**:
   ```bash
   docker ps
   ```
4. **Stop the Container**:
   ```bash
   docker stop <container_id>
   ```
5. **Remove the Container**:
   ```bash
   docker rm <container_id>
   ```

### With Docker Compose

1. **Build and Start**:
   ```bash
   docker-compose up --build -d
   ```
2. **Stop**:
   ```bash
   docker-compose down
   ```

---

## Features

1. **User-Friendly Booking Process**: Simplified hotel booking with an intuitive interface.  
2. **Flexible Room Selection**: Browse and choose from various room types and amenities.  
3. **Real-Time Data Handling**: Dynamically captures and stores booking details.  
4. **Customizable Booking Options**: Filter hotels based on preferences like room type and location.  
5. **Responsive Design**: Fully optimized for desktops, tablets, and mobile devices.  
6. **Docker Support**: Quick setup and deployment using Docker and Docker Compose.  
7. **Prompt Generation Script**: Generates custom booking scenarios for testing.  
8. **Error-Free Workflow**: Validates user inputs to ensure accurate bookings.  
9. **Live Booking Tracking**: Tracks live booking data in the browser console.  
10. **Built-In Discounts**: Displays dynamic pricing with discounts and final cost.  
11. **Secure Payment Options**: Supports detailed payment information with pay-later features.  
12. **Room and Hotel Ratings**: Shows hotel ratings and additional booking details.  

---

## Booking Workflow

The main goal of the Soho Hotel website is to provide a seamless booking experience for users. Here's how the booking flow works:

1. Users browse available hotels and rooms on the website.
2. They select a hotel, choose a room type, and enter booking details (name, email, phone, address, etc.).
3. Users review the summary of their booking, including pricing and other details.
4. Upon confirmation, the booking is saved, and the user receives a confirmation.

---

## Additional Information

### Booking Details

Users can provide the following information during booking:
- **Name**: The user's full name.
- **Email**: The user's email address.
- **Phone**: The user's phone number.
- **Street**: Street address for billing or reservation.
- **City**: City for the user’s stay.
- **Zip**: Zip code for the location.
- **Hotel**: Hotel choice for the booking.
- **Room Type**: The type of room selected (e.g., Luxury, Suite).
- **Price**: The total price of the booking.

### Notes on Frozen Date and Time

The application is frozen in time `check_in_date`:`01-01-2024` to `check_out_date`:`05-01-2024`. Any selected date reflects this baseline for consistent testing and demonstration. 

The application stores this information in `window.currentBookingInfo`:
```json
{
            "bookingDetails": {
                "booking_id": "4f289502-e95e-43ad-9cb1-5cc65e0dff0d",
                "check_in_date": "17-01-2024",
                "check_out_date": "20-01-2024",
                "hotel": {
                    "id": 11,
                    "name": "Mountain View Lodge",
                    "address": "Sample address for Monterey",
                    "roomType": "Penthouse",
                    "price": "17734",
                    "offer": "Breakfast Included",
                    "discount": 21,
                    "serviceFee": 618
                }
            },
            "userDetails": {
                "name": "Lucas King",
                "email": "user7361@yahoo.com",
                "phone": "4517283475"
            },
            "paymentDetails": {
                "discount": "0",
                "price": "17734",
                "priceAfterDiscount": "17734.0"
            },
            "isInFinalPage": true
}
```

### Time Frozen Information

The application assumes a fixed timeframe for demonstration and consistent testing purposes. The system is designed to show bookings and validations within this frozen date range:
- **Check-in Date**: `01-01-2024`
- **Check-out Date**: `05-01-2024`

This approach ensures all test cases and functionalities work reliably during development and demonstration.

### Booking Results

Completed bookings are stored in `window.bookingResults`:
```json
[
  {
            "bookingDetails": {
                "booking_id": "4f289502-e95e-43ad-9cb1-5cc65e0dff0d",
                "check_in_date": "17-01-2024",
                "check_out_date": "20-01-2024",
                "hotel": {
                    "id": 11,
                    "name": "Mountain View Lodge",
                    "address": "Sample address for Monterey",
                    "roomType": "Penthouse",
                    "price": "17734",
                    "offer": "Breakfast Included",
                    "discount": 21,
                    "serviceFee": 618
                }
            },
            "userDetails": {
                "name": "Lucas King",
                "email": "user7361@yahoo.com",
                "phone": "4517283475"
            },
            "paymentDetails": {
                "discount": "0",
                "price": "17734",
                "priceAfterDiscount": "17734.0"
            }
        }
]
```

---

## Deployment

To deploy using Docker:
1. Build the Docker image:
   ```bash
   docker buildx build --platform=linux/amd64 -f ./Dockerfile -t soho-hotel . --load
   ```
2. Run the container:
   ```bash
   docker run -p 3000:80 soho-hotel
   ```
3. Access the application at [http://localhost:3000](http://localhost:3000).

---

## Run Prompt Generation Script

### Setting Up a Virtual Environment for the Script

To effectively manage dependencies and ensure the script runs smoothly, it is recommended to set up a Python virtual environment. No external dependencies need to be installed for this Python script to run. Just make sure Python 3 is installed on your system.

---

### Steps to Set Up and Use the Virtual Environment

1. **Navigate to the Project Directory**:
   Ensure you are in the root directory of the project:
   ```bash
   cd soho-hotel
   ```

2. **Create a Virtual Environment**:
   Run the following command to create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. **Activate the Virtual Environment**:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. **Install Required Dependencies**:
   Use the `pip` command to install the necessary libraries:
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the Script**:
   ```bash
   python generate_prompts.py -n 10 -o my_custom_output.json
   ```

   Replace `10` with the desired number of tasks. `my_custom_output.json` with any name.

6. **Deactivate the Virtual Environment**:
   Once you’re done using the script, deactivate the virtual environment:
   ```bash
   deactivate
   ```

---

### Prerequisites
- Python must be installed (version 3.10 or later).
- No additional dependencies are required.

### Generate Booking Prompts
Use the script to generate random sample prompts:
```bash
python generate_prompts.py -n 10 -o my_custom_output.json
```
- `-n`: Number of prompts to generate.
- `-o`: Output file name.

**Output Example** (`my_custom_output.json`):
```json
[
   {
        "prompt": "I want to book a Economy room at Mountain View Lodge, located at Sample address for Monterey, in Monterey for 4 people from January 17, 2024 to January 20, 2024. The guest's name is Lucas King, phone number is 4517283475, and email is user7361@yahoo.com.",
        "queryParameters": {
            "city": "Monterey",
            "hotel_name": "Mountain View Lodge",
            "hotel_address": "Sample address for Monterey",
            "room_type": "Economy",
            "guests": 4,
            "check_in_date": "January 17, 2024",
            "check_out_date": "January 20, 2024",
            "name": "Lucas King",
            "phone": "4517283475",
            "email": "user7361@yahoo.com"
        },
        "bookingResults": {
            "bookingDetails": {
                "booking_id": "4f289502-e95e-43ad-9cb1-5cc65e0dff0d",
                "check_in_date": "17-01-2024",
                "check_out_date": "20-01-2024",
                "hotel": {
                    "id": 11,
                    "name": "Mountain View Lodge",
                    "address": "Sample address for Monterey",
                    "roomType": "Penthouse",
                    "price": "17734",
                    "offer": "Breakfast Included",
                    "discount": 21,
                    "serviceFee": 618
                }
            },
            "userDetails": {
                "name": "Lucas King",
                "email": "user7361@yahoo.com",
                "phone": "4517283475"
            },
            "paymentDetails": {
                "discount": "0",
                "price": "17734",
                "priceAfterDiscount": "17734.0"
            }
        }
    }
]

```

## Usage

### Booking a Room
1. Select a hotel and room type.
2. Enter booking details and confirm.
3. Check `window.bookingResults` for completed bookings.

---

## Testing

To test the booking flow:
- Check `window.currentBookingInfo` in the browser console for live booking details.
- Inspect `window.bookingResults` for completed bookings.

---

