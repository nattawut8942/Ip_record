-- Database Setup Script for IP Reservation System
-- Run this script to create the database and initial setup

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS ip_reservation 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Use the database
USE ip_reservation;

-- Run the MySQL-compatible schema
SOURCE schema_mysql.sql;
