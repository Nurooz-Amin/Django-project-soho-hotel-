import json
import random
from datetime import datetime, timedelta
from itertools import product
import uuid
import argparse

# Load hotel data
with open("src/database/hotelListData.json", "r") as file:
    hotels_data = json.load(file)

# Generates random Date Range for a booking, using a fixed base date
def generate_random_booking_dates(
    base_date=None, min_check_in_days=1, max_check_in_days=30, max_stay_duration=7
):
    if not base_date:
        random_year = random.randint(2020, 2030)
        base_date = f"{random_year}-01-01"  # Default to January 1st of the random year
    
    try:
        base_date = datetime.strptime(base_date, "%Y-%m-%d")
    except ValueError:
        raise ValueError("Invalid base_date format. Please provide date in 'YYYY-MM-DD' format.")

    check_in_date = base_date + timedelta(days=random.randint(min_check_in_days, max_check_in_days))
    stay_duration = random.randint(1, max_stay_duration)
    check_out_date = check_in_date + timedelta(days=stay_duration)

    # Format dates for different usages
    human_readable_date = lambda date: date.strftime("%B %d, %Y")  # For prompts
    result_format_date = lambda date: date.strftime("%d-%m-%Y")  # For booking results

    return {
        "prompt_date_format": human_readable_date(check_in_date),
        "result_date_format": result_format_date(check_in_date),
        "prompt_check_out_format": human_readable_date(check_out_date),
        "result_check_out_format": result_format_date(check_out_date),
    }

# Format date to human-readable format
def format_date_to_human_readable(date):
    return date.strftime("%d %B %Y")

# Generate random name
def get_random_name():
    first_names = [
        "Sarah", "John", "Emily", "Michael", "Sophia", "Daniel", "Ava",
        "James", "Emma", "Liam", "Olivia", "Noah", "Isabella", "Ethan",
        "Mia", "Lucas", "Charlotte", "Mason", "Amelia", "Elijah", "Harper",
    ]
    last_names = [
        "Smith", "Johnson", "Brown", "Taylor", "Anderson", "Thomas", "Jackson",
        "White", "Harris", "Martin", "Clark", "Lewis", "Walker", "Hall", "Allen",
        "Young", "King", "Wright", "Scott", "Adams",
    ]

    all_names = [f"{first} {last}" for first, last in product(first_names, last_names)]
    return random.choice(all_names)

# Generate random contact information
def get_random_contact():
    phone = f"{random.randint(1000000000, 9999999999)}"
    email_providers = ["gmail.com", "yahoo.com", "outlook.com", "mail.com"]
    email = f"user{random.randint(1000, 9999)}@{random.choice(email_providers)}"
    return phone, email

# Generate random guest count
def get_random_guest():
    return random.randint(1, 10)

# Generate random service fee
def get_random_service_fee():
    return random.randint(100, 1000)

# Generate random room type
def get_random_room_type():
    room_types = ["Luxury", "Standard", "Economy"]
    return random.choice(room_types)

# Calculate payment details
def calculate_payment(price, guests, room_type, discount=0, service_fee=0):
    room_multipliers = {
        "Luxury": 1.5,  # 50% price increase
        "Standard": 1,  # Base price
        "Economy": 0.8,  # 20% price decrease
    }

    multiplier = room_multipliers.get(room_type, 1)
    adjusted_price = price * multiplier
    price_after_discount = adjusted_price - (adjusted_price * discount / 100)
    total = price_after_discount + service_fee

    return {
        "basePrice": price,
        "roomType": room_type,
        "multiplier": multiplier,
        "adjustedPrice": adjusted_price,
        "discount": discount,
        "priceAfterDiscount": price_after_discount,
        "serviceFee": service_fee,
        "total": total,
    }

# Create booking result
def create_booking_result(hotel, price, check_in_date, check_out_date, guests, room_type, name, phone, email, discount=0):
    user_info = {
        "name": name,
        "email": email,
        "phone": phone,
    }

    # Ensure room_type is valid for the hotel
    available_room_types = hotel.get("roomDetails", [])
    room_type = random.choice(available_room_types) if available_room_types else room_type

    service_fee = get_random_service_fee()
    payment_info = calculate_payment(price, guests, room_type, discount, service_fee)

    reservation = {
        "booking_id": f"{str(uuid.uuid4())}",
        "check_in_date": check_in_date,  # Use the check-in date from query parameters
        "check_out_date": check_out_date,  # Use the check-out date from query parameters
        "hotel": {
            "id": hotel["id"],
            "name": hotel["name"],
            "address": hotel["address"],
            "roomType": room_type,
            "price": hotel["price"],
            "offer": hotel["offer"],
            "discount": hotel["discount"],
            "serviceFee": service_fee,
        },
    }

    booking_result = {
        "bookingDetails": reservation,
        "userDetails": user_info,
        "paymentDetails": {
            "discount": str(payment_info["discount"]),
            "price": str(payment_info["basePrice"]),
            "priceAfterDiscount": str(payment_info["priceAfterDiscount"]),
        },
    }

    return booking_result

# Generate prompts with results
def create_prompts_with_results(num_prompts, output_file):
    output_list = []

    prompt_templates =  [
   
  "I want to book a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. My name is {name}, and you can reach me at {phone} or {email}.",
  "Can you help me reserve a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} guests from {check_in_date} to {check_out_date}? My contact details are {name}, {phone}, and {email}.",
  "I’d like to book a {room_type} room at {hotel_name}, which is located at {hotel_address}, in {city}, for {guests} people from {check_in_date} to {check_out_date}. My name is {name}, and I can be reached at {phone} or {email}.",
  "Please book a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} guests from {check_in_date} to {check_out_date}. You can reach me at {phone} or {email}, my name is {name}.",
  "I’m planning to stay at {hotel_name}, located at {hotel_address}, in {city} from {check_in_date} to {check_out_date} with {guests} people. My name is {name}, and you can contact me at {phone} or {email}.",
  "Could you reserve a {room_type} room at {hotel_name}, located at {hotel_address}, in {city}, for {guests} people from {check_in_date} to {check_out_date}? My name is {name}, and my phone number is {phone}, email: {email}.",
  "I’m looking to book a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} guests from {check_in_date} to {check_out_date}. You can contact me at {phone} or {email}, my name is {name}.",
  "Help me secure a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. My name is {name}, and my phone is {phone}, email is {email}.",
  "Could you assist me in booking a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}? My name is {name}, and you can reach me at {phone} or {email}.",
  "I need to finalize a booking for a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. Please reach me at {phone}, my email is {email}, and my name is {name}.",
  "I’d love to book a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. My contact information is {name}, {phone}, {email}.",
  "Can you help me book a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} guests from {check_in_date} to {check_out_date}? My name is {name}, you can contact me at {phone} or {email}.",
  "I’m planning a stay at {hotel_name}, situated at {hotel_address}, in {city}, from {check_in_date} to {check_out_date} with {guests} people. My name is {name}, and you can reach me at {phone} or {email}.",
  "Please book a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. My contact information is {name}, {phone}, {email}.",
  "Help me reserve a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} guests from {check_in_date} to {check_out_date}. You can reach me at {phone} or {email}, my name is {name}.",
  "I’m looking to confirm a booking for a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. Please contact me at {phone}, my email is {email}, and my name is {name}.",
  "I want to book a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. You can reach me at {phone}, and my email is {email}, my name is {name}.",
  "Please book a {room_type} room at {hotel_name}, located at {hotel_address}, in {city}, for {guests} guests from {check_in_date} to {check_out_date}. My contact information is {name}, {phone}, {email}.",
  "Can you help me reserve a {room_type} room at {hotel_name}, situated at {hotel_address}, in {city}, for {guests} people from {check_in_date} to {check_out_date}? My name is {name}, and my phone is {phone}, email is {email}.",
  "I need to finalize a booking for a {room_type} room at {hotel_name}, located at {hotel_address}, in {city} for {guests} people from {check_in_date} to {check_out_date}. My name is {name}, and you can contact me at {phone} or {email}."

    ]

    for _ in range(num_prompts):
        hotel = random.choice(hotels_data)
        room_type = get_random_room_type()
        dates = generate_random_booking_dates()
        guests = get_random_guest()
        name = get_random_name()
        phone, email = get_random_contact()

        # Use formatted dates
        check_in_date_prompt = dates["prompt_date_format"]
        check_out_date_prompt = dates["prompt_check_out_format"]
        check_in_date_result = dates["result_date_format"]
        check_out_date_result = dates["result_check_out_format"]

        # Generate prompt
        template = random.choice(prompt_templates)
        prompt = template.format(
            city=hotel["place"],
            hotel_name=hotel["name"],
            hotel_address=hotel["address"],
            room_type=room_type,
            guests=guests,
            check_in_date=check_in_date_prompt,
            check_out_date=check_out_date_prompt,
            name=name,
            phone=phone,
            email=email,
        )

        query_parameters = {
            "city": hotel["place"],
            "hotel_name": hotel["name"],
            "hotel_address": hotel["address"],
            "room_type": room_type,
            "guests": guests,
            "check_in_date": check_in_date_prompt,
            "check_out_date": check_out_date_prompt,
            "name": name,
            "phone": phone,
            "email": email,
        }

        price = int(hotel["price"])
        booking_result = create_booking_result(
            hotel, price, check_in_date_result, check_out_date_result, guests, room_type, name, phone, email
        )

        output_list.append(
            {
                "prompt": prompt,
                "bookingResults": booking_result,
            }
        )

    # Save prompts and booking results to the specified output file
    with open(output_file, "w", encoding="utf-8") as file:
        json.dump(output_list, file, indent=4)

    print(f"Generated {num_prompts} prompts and saved to {output_file}.")
    return output_list

if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Generate booking prompts and results."
    )
    parser.add_argument(
        "-n",
        "--num_prompts",
        type=int,
        default=20,
        help="Number of Hotel Booking prompts to generate (default: 20).",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=str,
        default="generated_hotel_booking_prompts.json",
        help="Output file to save the prompts and results (default: 'generated_hotel_booking_prompts.json').",
    )

    args = parser.parse_args()
    create_prompts_with_results(args.num_prompts, args.output)
