-- Users Table
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'customer', -- 'customer' or 'admin'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Suits Table
CREATE TABLE suits (
    suit_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    size VARCHAR(50),
    color VARCHAR(50),
    -- Price for selling the suit
    price_sale NUMERIC(10, 2),
    -- Price for renting the suit per day
    price_rent_per_day NUMERIC(10, 2),
    -- How many of this suit are available in total
    inventory_stock INT NOT NULL DEFAULT 1,
    image_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table (for sales)
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id),
    suit_id INT NOT NULL REFERENCES suits(suit_id),
    quantity INT NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- e.g., pending, completed, cancelled
    order_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Rentals Table
CREATE TABLE rentals (
    rental_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(user_id),
    suit_id INT NOT NULL REFERENCES suits(suit_id),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'booked', -- e.g., booked, active, completed, cancelled
    rental_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    -- Ensure a suit cannot be rented by two people at the same time
    CONSTRAINT no_overlapping_rentals EXCLUDE USING gist (
        suit_id WITH =,
        daterange(start_date, end_date, '[]') WITH &&
    )
);

-- Create an extension required for the GIST constraint on rentals
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- Indexes for performance
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_suit_id ON orders(suit_id);
CREATE INDEX idx_rentals_user_id ON rentals(user_id);
CREATE INDEX idx_rentals_suit_id ON rentals(suit_id);
CREATE INDEX idx_rentals_dates ON rentals(start_date, end_date);
