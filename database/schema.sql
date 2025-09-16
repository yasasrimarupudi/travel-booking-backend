-- Users table
DROP TABLE IF EXISTS users;
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    phone TEXT,
    dateOfBirth DATE,
    role TEXT CHECK(role IN ('user','admin')) DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Airlines table
DROP TABLE IF EXISTS airlines;
CREATE TABLE IF NOT EXISTS airlines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL
);

-- Airports table
DROP TABLE IF EXISTS airports;
CREATE TABLE IF NOT EXISTS airports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL
);

-- Flights table
DROP TABLE IF EXISTS flights;
CREATE TABLE IF NOT EXISTS flights (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    airline_id INTEGER NOT NULL,
    flight_number TEXT UNIQUE NOT NULL,
    origin_airport_id INTEGER NOT NULL,
    destination_airport_id INTEGER NOT NULL,
    departure_time DATETIME NOT NULL,
    arrival_time DATETIME NOT NULL,
    price REAL NOT NULL,
    seats_available INTEGER NOT NULL,
    FOREIGN KEY (airline_id) REFERENCES airlines(id),
    FOREIGN KEY (origin_airport_id) REFERENCES airports(id),
    FOREIGN KEY (destination_airport_id) REFERENCES airports(id)
);

-- Hotels table
DROP TABLE IF EXISTS hotels;
CREATE TABLE IF NOT EXISTS hotels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    city TEXT NOT NULL,
    country TEXT NOT NULL,
    starRating REAL
);

-- Hotel Rooms table
DROP TABLE IF EXISTS hotel_rooms;
CREATE TABLE IF NOT EXISTS hotel_rooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hotel_id INTEGER NOT NULL,
    room_type TEXT NOT NULL,
    price REAL NOT NULL,
    availability INTEGER NOT NULL,
    FOREIGN KEY (hotel_id) REFERENCES hotels(id)
);

-- Holiday Packages table
DROP TABLE IF EXISTS packages;
CREATE TABLE IF NOT EXISTS packages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    duration_days INTEGER NOT NULL
);

-- Bookings table
DROP TABLE IF EXISTS bookings;
CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    booking_type TEXT CHECK(booking_type IN ('flight','hotel','package')) NOT NULL,
    reference TEXT UNIQUE NOT NULL,
    status TEXT CHECK(status IN ('pending','confirmed','cancelled')) DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Passengers table
DROP TABLE IF EXISTS passengers;
CREATE TABLE IF NOT EXISTS passengers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL,
    title TEXT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    dateOfBirth DATE,
    age INTEGER,
    passportNumber TEXT,
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
);

-- Payments table
DROP TABLE IF EXISTS payments;
CREATE TABLE IF NOT EXISTS payments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    status TEXT CHECK(status IN ('pending','completed','failed')) DEFAULT 'pending',
    payment_method TEXT NOT NULL,
    transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id)
);
CREATE TABLE IF NOT EXISTS FlightBookings (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER NOT NULL,
    flight_id     INTEGER NOT NULL,
    journey_date  TEXT    NOT NULL,
    class         TEXT    NOT NULL,
    contact_email TEXT    NOT NULL,
    contact_phone TEXT    NOT NULL,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id)  REFERENCES users(id),
    FOREIGN KEY(flight_id) REFERENCES flights(id)
);
CREATE TABLE IF NOT EXISTS FlightPassengers (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id    INTEGER NOT NULL,
    title         TEXT,
    first_name    TEXT,
    last_name     TEXT,
    date_of_birth TEXT,
    passport_num  TEXT,
    FOREIGN KEY(booking_id) REFERENCES FlightBookings(id)
);

-- HotelBookings table
CREATE TABLE IF NOT EXISTS HotelBookings (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER NOT NULL,
    hotel_id      INTEGER NOT NULL,
    check_in      TEXT NOT NULL,
    check_out     TEXT NOT NULL,
    guests        INTEGER DEFAULT 1,
    status        TEXT DEFAULT 'CONFIRMED',
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id)  REFERENCES users(id),
    FOREIGN KEY(hotel_id) REFERENCES hotels(id)
);
