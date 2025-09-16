-- Users
INSERT INTO users (firstName, lastName, email, password, phone, dateOfBirth, role)
VALUES 
('Admin', 'User', 'admin@example.com', 'admin123', '+911234567890', '1990-01-01', 'admin'),
('John', 'Doe', 'john@example.com', 'password123', '+911234567891', '1990-05-12', 'user'),
('Jane', 'Smith', 'jane@example.com', 'password456', '+911234567892', '1992-08-21', 'user');

-- Airlines
INSERT INTO airlines (name, code) VALUES
('Air India','AI'),
('IndiGo','6E'),
('SpiceJet','SG');

-- Airports
INSERT INTO airports (name, city, country, code) VALUES
('Indira Gandhi International Airport', 'Delhi', 'India', 'DEL'),
('Chhatrapati Shivaji International Airport', 'Mumbai', 'India', 'BOM'),
('Kempegowda International Airport', 'Bangalore', 'India', 'BLR');

-- Flights
INSERT INTO flights (airline_id, flight_number, origin_airport_id, destination_airport_id, departure_time, arrival_time, price, seats_available) VALUES
(1, 'AI101', 1, 2, '2025-09-15 10:00:00', '2025-09-15 12:30:00', 5000, 100),
(2, '6E202', 2, 3, '2025-09-16 14:00:00', '2025-09-16 16:00:00', 4000, 80),
(3, 'SG303', 3, 1, '2025-09-17 09:00:00', '2025-09-17 11:30:00', 4500, 90);

-- Hotels
INSERT INTO hotels (name, city, country, starRating) VALUES
('Taj Palace', 'Delhi', 'India', 4.8),
('Oberoi Hotel', 'Mumbai', 'India', 4.7),
('ITC Gardenia', 'Bangalore', 'India', 4.6);

-- Hotel Rooms
INSERT INTO hotel_rooms (hotel_id, room_type, price, availability) VALUES
(1, 'Deluxe', 7000, 20),
(2, 'Executive', 6500, 15),
(3, 'Suite', 8000, 10);

-- Holiday Packages
INSERT INTO packages (name, description, price, duration_days) VALUES
('Goa Holiday Package','3 Nights 4 Days stay in Goa with sightseeing.',15000,4),
('Kerala Backwaters','5 Nights 6 Days trip covering Alleppey and Munnar.',25000,6),
('Rajasthan Royal Tour','7 Nights 8 Days covering Jaipur, Udaipur, and Jodhpur.',35000,8);
