-- Seed Data

-- Couriers
INSERT INTO couriers (id, name, daily_capacity, is_active) VALUES
(1, 'DHL', 100, 1),
(2, 'FedEx', 80, 1),
(3, 'BlueDart', 120, 1),
(4, 'DTDC', 90, 1),
(5, 'Delhivery', 150, 1),
(6, 'EcomExpress', 110, 1),
(7, 'Shadowfax', 70, 1),
(8, 'XpressBees', 60, 1),
(9, 'Dunzo', 50, 1),
(10, 'Porter', 100, 1);

-- Courier Locations
INSERT INTO courier_locations (courier_id, city, zone) VALUES
(1, 'Mumbai', 'Andheri'), (1, 'Mumbai', 'Bandra'),
(2, 'Mumbai', 'Bandra'), (2, 'Mumbai', 'Juhu'),
(3, 'Delhi', 'Rohini'), (3, 'Delhi', 'Pitampura'),
(4, 'Delhi', 'Dwarka'), (4, 'Delhi', 'Janakpuri'),
(5, 'Bangalore', 'Koramangala'), (5, 'Bangalore', 'HSR Layout'),
(6, 'Bangalore', 'Indiranagar'), (6, 'Bangalore', 'Whitefield'),
(7, 'Pune', 'Hinjewadi'), (7, 'Pune', 'Wakad'),
(8, 'Pune', 'Viman Nagar'), (8, 'Pune', 'Kalyani Nagar'),
(9, 'Chennai', 'T Nagar'), (9, 'Chennai', 'Kodambakkam'),
(10, 'Chennai', 'Adyar'), (10, 'Chennai', 'Thiruvanmiyur');

-- Orders (50 Sample Orders)
-- We will use a stored procedure block or just bulk insert to keep it simple and compatible.
INSERT INTO orders (order_date, delivery_city, delivery_zone, order_value, status) VALUES
('2026-01-17 10:00:00', 'Mumbai', 'Andheri', 500.00, 'NEW'),
('2026-01-17 10:05:00', 'Mumbai', 'Bandra', 1200.00, 'NEW'),
('2026-01-17 10:10:00', 'Delhi', 'Rohini', 300.00, 'NEW'),
('2026-01-17 10:15:00', 'Bangalore', 'Koramangala', 800.00, 'NEW'),
('2026-01-17 10:20:00', 'Mumbai', 'Andheri', 450.00, 'NEW'),
('2026-01-17 10:25:00', 'Delhi', 'Dwarka', 600.00, 'NEW'),
('2026-01-17 10:30:00', 'Pune', 'Hinjewadi', 1500.00, 'NEW'),
('2026-01-17 10:35:00', 'Chennai', 'T Nagar', 250.00, 'NEW'),
('2026-01-17 10:40:00', 'Bangalore', 'Indiranagar', 700.00, 'NEW'),
('2026-01-17 10:45:00', 'Mumbai', 'Andheri', 550.00, 'NEW'),
('2026-01-17 10:50:00', 'Pune', 'Viman Nagar', 900.00, 'NEW'),
('2026-01-17 10:55:00', 'Chennai', 'Adyar', 350.00, 'NEW'),
('2026-01-17 11:00:00', 'Delhi', 'Rohini', 400.00, 'NEW'),
('2026-01-17 11:05:00', 'Mumbai', 'Bandra', 1100.00, 'NEW'),
('2026-01-17 11:10:00', 'Bangalore', 'Whitefield', 950.00, 'NEW'),
('2026-01-17 11:15:00', 'Mumbai', 'Juhu', 1300.00, 'NEW'),
('2026-01-17 11:20:00', 'Delhi', 'Dwarka', 650.00, 'NEW'),
('2026-01-17 11:25:00', 'Pune', 'Wakad', 1400.00, 'NEW'),
('2026-01-17 11:30:00', 'Chennai', 'Thiruvanmiyur', 200.00, 'NEW'),
('2026-01-17 11:35:00', 'Bangalore', 'HSR Layout', 750.00, 'NEW'),
-- Repeat some to get volume
('2026-01-17 12:00:00', 'Mumbai', 'Andheri', 510.00, 'NEW'),
('2026-01-17 12:05:00', 'Mumbai', 'Bandra', 1210.00, 'NEW'),
('2026-01-17 12:10:00', 'Delhi', 'Rohini', 310.00, 'NEW'),
('2026-01-17 12:15:00', 'Bangalore', 'Koramangala', 810.00, 'NEW'),
('2026-01-17 12:20:00', 'Mumbai', 'Andheri', 460.00, 'NEW'),
('2026-01-17 12:25:00', 'Delhi', 'Dwarka', 610.00, 'NEW'),
('2026-01-17 12:30:00', 'Pune', 'Hinjewadi', 1510.00, 'NEW'),
('2026-01-17 12:35:00', 'Chennai', 'T Nagar', 260.00, 'NEW'),
('2026-01-17 12:40:00', 'Bangalore', 'Indiranagar', 710.00, 'NEW'),
('2026-01-17 12:45:00', 'Mumbai', 'Andheri', 560.00, 'NEW'),
('2026-01-17 12:50:00', 'Pune', 'Viman Nagar', 910.00, 'NEW'),
('2026-01-17 12:55:00', 'Chennai', 'Adyar', 360.00, 'NEW'),
('2026-01-17 13:00:00', 'Delhi', 'Rohini', 410.00, 'NEW'),
('2026-01-17 13:05:00', 'Mumbai', 'Bandra', 1110.00, 'NEW'),
('2026-01-17 13:10:00', 'Bangalore', 'Whitefield', 960.00, 'NEW'),
('2026-01-17 13:15:00', 'Mumbai', 'Juhu', 1310.00, 'NEW'),
('2026-01-17 13:20:00', 'Delhi', 'Dwarka', 660.00, 'NEW'),
('2026-01-17 13:25:00', 'Pune', 'Wakad', 1410.00, 'NEW'),
('2026-01-17 13:30:00', 'Chennai', 'Thiruvanmiyur', 210.00, 'NEW'),
('2026-01-17 13:35:00', 'Bangalore', 'HSR Layout', 760.00, 'NEW');
