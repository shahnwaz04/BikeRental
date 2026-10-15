import logo from "./logo.svg";
import gmail_logo from "./gmail_logo.svg";
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import menu_icon from "./menu_icon.svg";
import search_icon from "./search_icon.svg"
import close_icon from "./close_icon.svg"
import users_icon from "./users_icon.svg"
import car_icon from "./car_icon.svg"
import location_icon from "./location_icon.svg"
import fuel_icon from "./fuel_icon.svg"
import addIcon from "./addIcon.svg"
import carIcon from "./carIcon.svg"
import carIconColored from "./carIconColored.svg"
import dashboardIcon from "./dashboardIcon.svg"
import dashboardIconColored from "./dashboardIconColored.svg"
import addIconColored from "./addIconColored.svg"
import listIcon from "./listIcon.svg"
import listIconColored from "./listIconColored.svg"
import cautionIconColored from "./cautionIconColored.svg"
import arrow_icon from "./arrow_icon.svg"
import star_icon from "./star_icon.svg"
import check_icon from "./check_icon.svg"
import tick_icon from "./tick_icon.svg"
import delete_icon from "./delete_icon.svg"
import eye_icon from "./eye_icon.svg"
import eye_close_icon from "./eye_close_icon.svg"
import filter_icon from "./filter_icon.svg"
import edit_icon from "./edit_icon.svg"
import calendar_icon_colored from "./calendar_icon_colored.svg"
import location_icon_colored from "./location_icon_colored.svg"
import testimonial_image_1 from "./testimonial_image_1.png"
import testimonial_image_2 from "./testimonial_image_2.png"
import main_car from "./main_car.png"
import banner_car_image from "./banner_car_image.png"
import user_profile from "./user_profile.png"
import upload_icon from "./upload_icon.svg"
import car_image1 from "./car_image1.png"
import car_image2 from "./car_image2.png"
import car_image3 from "./car_image3.png"
import car_image4 from "./car_image4.png"
import banner_bike_image from './Bike-Banner.png'

export const indiaLocations = [
    { name: 'Andhra Pradesh', lat: 15.9129, lon: 79.7400 },
    { name: 'Arunachal Pradesh', lat: 28.2180, lon: 94.7278 },
    { name: 'Assam', lat: 26.2006, lon: 92.9376 },
    { name: 'Bihar', lat: 25.0961, lon: 85.3131 },
    { name: 'Chhattisgarh', lat: 21.2787, lon: 81.8661 },
    { name: 'Goa', lat: 15.2993, lon: 74.1240 },
    { name: 'Gujarat', lat: 22.2587, lon: 71.1924 },
    { name: 'Haryana', lat: 29.0588, lon: 76.0856 },
    { name: 'Himachal Pradesh', lat: 31.1048, lon: 77.1734 },
    { name: 'Jharkhand', lat: 23.6102, lon: 85.2799 },
    { name: 'Karnataka', lat: 15.3173, lon: 75.7139 },
    { name: 'Kerala', lat: 10.8505, lon: 76.2711 },
    { name: 'Madhya Pradesh', lat: 22.9734, lon: 78.6569 },
    { name: 'Maharashtra', lat: 19.7515, lon: 75.7139 },
    { name: 'Manipur', lat: 24.6637, lon: 93.9063 },
    { name: 'Meghalaya', lat: 25.4670, lon: 91.3662 },
    { name: 'Mizoram', lat: 23.1645, lon: 92.9376 },
    { name: 'Nagaland', lat: 26.1584, lon: 94.5624 },
    { name: 'Odisha', lat: 20.9517, lon: 85.0985 },
    { name: 'Punjab', lat: 31.1471, lon: 75.3412 },
    { name: 'Rajasthan', lat: 27.0238, lon: 74.2179 },
    { name: 'Sikkim', lat: 27.5330, lon: 88.5122 },
    { name: 'Tamil Nadu', lat: 11.1271, lon: 78.6569 },
    { name: 'Telangana', lat: 18.1124, lon: 79.0193 },
    { name: 'Tripura', lat: 23.9408, lon: 91.9882 },
    { name: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
    { name: 'Uttarakhand', lat: 30.0668, lon: 79.0193 },
    { name: 'West Bengal', lat: 22.9868, lon: 87.8550 },
    { name: 'Andaman and Nicobar Islands', lat: 11.7401, lon: 92.6586 },
    { name: 'Chandigarh', lat: 30.7333, lon: 76.7794 },
    { name: 'Dadra and Nagar Haveli and Daman and Diu', lat: 20.1809, lon: 73.0169 },
    { name: 'Delhi', lat: 28.7041, lon: 77.1025 },
    { name: 'Jammu and Kashmir', lat: 33.7782, lon: 76.5762 },
    { name: 'Ladakh', lat: 34.1526, lon: 77.5771 },
    { name: 'Lakshadweep', lat: 10.5667, lon: 72.6417 },
    { name: 'Puducherry', lat: 11.9416, lon: 79.8083 },
]

export const assets = {
    logo,
    gmail_logo,
    facebook_logo,
    instagram_logo,
    twitter_logo,
    menu_icon,
    search_icon,
    close_icon,
    users_icon,
    edit_icon,
    car_icon,
    location_icon,
    fuel_icon,
    addIcon,
    carIcon,
    carIconColored,
    dashboardIcon,
    dashboardIconColored,
    addIconColored,
    listIcon,
    listIconColored,
    cautionIconColored,
    calendar_icon_colored,
    location_icon_colored,
    arrow_icon,
    star_icon,
    check_icon,
    tick_icon,
    delete_icon,
    eye_icon,
    eye_close_icon,
    filter_icon,
    testimonial_image_1,
    testimonial_image_2,
    main_car,
    banner_car_image,
    banner_bike_image,
    car_image1,
    upload_icon,
    user_profile,
    car_image2,
    car_image3,
    car_image4
}

export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Bikes", path: "/bikes" },
    { name: "My Bookings", path: "/my-bookings" },
]

export const ownerMenuLinks = [
    { name: "Dashboard", path: "/owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Add bike", path: "/owner/add-bike", icon: addIcon, coloredIcon: addIconColored },
    { name: "Manage Bikes", path: "/owner/manage-bikes", icon: carIcon, coloredIcon: carIconColored },
    { name: "Manage Bookings", path: "/owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
]

export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "GreatStack",
  "email": "admin@example.com",
  "role": "owner",
  "image": user_profile,
}

export const dummyCarData = [
    {
        "_id": "67ff5bc069c03d4e45f30b77",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Royal Enfield",
        "model": "Classic 350",
        "image": car_image1,
        "year": 2024,
        "category": "Cruiser",
        "seating_capacity": 2,
        "fuel_type": "Petrol",
        "transmission": "Manual",
        "pricePerDay": 80,
        "location": "Delhi",
        "description": "The Royal Enfield Classic 350 is a comfortable cruiser built for city rides and weekend trips, with a relaxed riding posture and classic styling.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T07:26:56.215Z",
    },
    {
        "_id": "67ff6b758f1b3684286a2a65",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Honda",
        "model": "Activa 6G",
        "image": car_image2,
        "year": 2023,
        "category": "Scooter",
        "seating_capacity": 2,
        "fuel_type": "Petrol",
        "transmission": "Automatic",
        "pricePerDay": 25,
        "location": "Maharashtra",
        "description": "The Honda Activa 6G is an easy-to-ride scooter for daily commutes, with automatic transmission and excellent fuel efficiency.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:33:57.993Z",
    },
    {
        "_id": "67ff6b9f8f1b3684286a2a68",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Yamaha",
        "model": "R15 V4",
        "image": car_image3,
        "year": 2024,
        "category": "Sport",
        "seating_capacity": 2,
        "fuel_type": "Petrol",
        "transmission": "Manual",
        "pricePerDay": 60,
        "location": "Karnataka",
        "description": "The Yamaha R15 V4 is a sport bike with sharp handling and a fun ride, ideal for city streets and weekend canyon runs.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:34:39.592Z",
    },
    {
        "_id": "68009c93a3f5fc6338ea7e34",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "TVS",
        "model": "iQube",
        "image": car_image4,
        "year": 2024,
        "category": "Electric",
        "seating_capacity": 2,
        "fuel_type": "Electric",
        "transmission": "Automatic",
        "pricePerDay": 35,
        "location": "Tamil Nadu",
        "description": "The TVS iQube is a quiet electric scooter with instant pickup, low running cost, and an easy ride for urban travel.",
        "isAvaliable": true,
        "createdAt": "2025-04-17T06:15:47.318Z",
    }
];

export const dummyMyBookingsData = [
    {
        "_id": "68482bcc98eb9722b7751f70",
        "car": dummyCarData[0],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-13T00:00:00.000Z",
        "returnDate": "2025-06-14T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T12:57:48.244Z",
    },
    {
        "_id": "68482bb598eb9722b7751f60",
        "car": dummyCarData[1],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-12T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 130,
        "createdAt": "2025-06-10T12:57:25.613Z",
    },
    {
        "_id": "684800fa0fb481c5cfd92e56",
        "car": dummyCarData[2],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 600,
        "createdAt": "2025-06-10T09:55:06.379Z",
    },
    {
        "_id": "6847fe790fb481c5cfd92d94",
        "car": dummyCarData[3],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T09:44:25.410Z",
    }
]

export const dummyDashboardData = {
    "totalCars": 4,
    "totalBookings": 2,
    "pendingBookings": 0,
    "completedBookings": 2,
    "recentBookings": [
        dummyMyBookingsData[0],
        dummyMyBookingsData[1]
    ],
    "monthlyRevenue": 840
}