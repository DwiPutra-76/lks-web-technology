-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Jul 27, 2026 at 02:19 PM
-- Server version: 9.3.0
-- PHP Version: 8.4.11

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `fwc_ticketing_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` bigint UNSIGNED NOT NULL,
  `user_id` bigint UNSIGNED NOT NULL,
  `fixture_ticket_id` bigint UNSIGNED NOT NULL,
  `booking_reference` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `currency` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USD',
  `quantity` tinyint UNSIGNED NOT NULL,
  `subtotal_amount` double NOT NULL,
  `service_fee` double NOT NULL,
  `total_amount` double NOT NULL,
  `payment_status` enum('PENDING','PAID','EXPIRED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `payment_expired_at` timestamp NULL DEFAULT NULL,
  `payment_paid_at` timestamp NULL DEFAULT NULL,
  `payment_method` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `fixtures`
--

CREATE TABLE `fixtures` (
  `id` bigint UNSIGNED NOT NULL,
  `home_team_id` bigint UNSIGNED NOT NULL,
  `away_team_id` bigint UNSIGNED NOT NULL,
  `stage` enum('GROUP STAGE','ROUND OF 32','ROUND OF 16','QUARTER FINAL','SEMI FINAL','THIRD PLACE','FINAL') COLLATE utf8mb4_unicode_ci NOT NULL,
  `stadium_id` bigint UNSIGNED NOT NULL,
  `match_datetime` timestamp NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `fixtures`
--

INSERT INTO `fixtures` (`id`, `home_team_id`, `away_team_id`, `stage`, `stadium_id`, `match_datetime`) VALUES
(1, 27, 39, 'GROUP STAGE', 1, '2026-06-11 06:00:00'),
(2, 40, 13, 'GROUP STAGE', 2, '2026-06-11 13:00:00'),
(3, 8, 6, 'GROUP STAGE', 12, '2026-06-12 08:00:00'),
(4, 46, 33, 'GROUP STAGE', 16, '2026-06-12 11:00:00'),
(5, 35, 43, 'GROUP STAGE', 15, '2026-06-13 05:00:00'),
(6, 7, 28, 'GROUP STAGE', 11, '2026-06-13 11:00:00'),
(7, 3, 45, 'GROUP STAGE', 13, '2026-06-13 14:00:00'),
(8, 21, 37, 'GROUP STAGE', 9, '2026-06-13 14:00:00'),
(9, 19, 12, 'GROUP STAGE', 5, '2026-06-14 05:00:00'),
(10, 29, 25, 'GROUP STAGE', 4, '2026-06-14 08:00:00'),
(11, 24, 15, 'GROUP STAGE', 10, '2026-06-14 12:00:00'),
(12, 42, 44, 'GROUP STAGE', 3, '2026-06-14 13:00:00'),
(13, 41, 9, 'GROUP STAGE', 7, '2026-06-15 05:00:00'),
(14, 5, 16, 'GROUP STAGE', 14, '2026-06-15 05:00:00'),
(15, 36, 47, 'GROUP STAGE', 8, '2026-06-15 11:00:00'),
(16, 22, 30, 'GROUP STAGE', 16, '2026-06-15 11:00:00'),
(17, 18, 38, 'GROUP STAGE', 11, '2026-06-16 08:00:00'),
(18, 23, 31, 'GROUP STAGE', 9, '2026-06-16 11:00:00'),
(19, 2, 1, 'GROUP STAGE', 6, '2026-06-16 13:00:00'),
(20, 4, 26, 'GROUP STAGE', 15, '2026-06-16 14:00:00'),
(21, 34, 14, 'GROUP STAGE', 5, '2026-06-17 05:00:00'),
(22, 17, 11, 'GROUP STAGE', 4, '2026-06-17 08:00:00'),
(23, 20, 32, 'GROUP STAGE', 12, '2026-06-17 12:00:00'),
(24, 48, 10, 'GROUP STAGE', 1, '2026-06-17 13:00:00'),
(25, 43, 6, 'GROUP STAGE', 16, '2026-06-18 05:00:00'),
(26, 13, 39, 'GROUP STAGE', 7, '2026-06-18 05:00:00'),
(27, 8, 35, 'GROUP STAGE', 13, '2026-06-18 08:00:00'),
(28, 27, 40, 'GROUP STAGE', 2, '2026-06-18 12:00:00'),
(29, 46, 3, 'GROUP STAGE', 14, '2026-06-19 05:00:00'),
(30, 37, 28, 'GROUP STAGE', 9, '2026-06-19 11:00:00'),
(31, 45, 33, 'GROUP STAGE', 15, '2026-06-19 13:00:00'),
(32, 7, 21, 'GROUP STAGE', 10, '2026-06-19 14:00:00'),
(33, 29, 42, 'GROUP STAGE', 5, '2026-06-20 05:00:00'),
(34, 19, 24, 'GROUP STAGE', 12, '2026-06-20 09:00:00'),
(35, 15, 12, 'GROUP STAGE', 6, '2026-06-20 12:00:00'),
(36, 44, 25, 'GROUP STAGE', 3, '2026-06-20 15:00:00'),
(37, 41, 36, 'GROUP STAGE', 7, '2026-06-21 05:00:00'),
(38, 5, 22, 'GROUP STAGE', 16, '2026-06-21 05:00:00'),
(39, 30, 16, 'GROUP STAGE', 13, '2026-06-21 11:00:00'),
(40, 47, 9, 'GROUP STAGE', 8, '2026-06-21 11:00:00'),
(41, 2, 4, 'GROUP STAGE', 4, '2026-06-22 05:00:00'),
(42, 18, 23, 'GROUP STAGE', 10, '2026-06-22 10:00:00'),
(43, 31, 38, 'GROUP STAGE', 11, '2026-06-22 13:00:00'),
(44, 26, 1, 'GROUP STAGE', 15, '2026-06-22 13:00:00'),
(45, 34, 48, 'GROUP STAGE', 5, '2026-06-23 05:00:00'),
(46, 17, 20, 'GROUP STAGE', 9, '2026-06-23 09:00:00'),
(47, 32, 11, 'GROUP STAGE', 12, '2026-06-23 12:00:00'),
(48, 10, 14, 'GROUP STAGE', 2, '2026-06-23 13:00:00'),
(49, 6, 35, 'GROUP STAGE', 14, '2026-06-24 05:00:00'),
(50, 43, 8, 'GROUP STAGE', 13, '2026-06-24 05:00:00'),
(51, 28, 21, 'GROUP STAGE', 7, '2026-06-24 11:00:00'),
(52, 37, 7, 'GROUP STAGE', 8, '2026-06-24 11:00:00'),
(53, 13, 27, 'GROUP STAGE', 1, '2026-06-24 12:00:00'),
(54, 39, 40, 'GROUP STAGE', 3, '2026-06-24 12:00:00'),
(55, 12, 24, 'GROUP STAGE', 10, '2026-06-25 09:00:00'),
(56, 15, 19, 'GROUP STAGE', 11, '2026-06-25 09:00:00'),
(57, 25, 42, 'GROUP STAGE', 4, '2026-06-25 11:00:00'),
(58, 44, 29, 'GROUP STAGE', 6, '2026-06-25 11:00:00'),
(59, 45, 46, 'GROUP STAGE', 16, '2026-06-25 12:00:00'),
(60, 33, 3, 'GROUP STAGE', 15, '2026-06-25 12:00:00'),
(61, 38, 23, 'GROUP STAGE', 12, '2026-06-26 08:00:00'),
(62, 31, 18, 'GROUP STAGE', 9, '2026-06-26 08:00:00'),
(63, 47, 41, 'GROUP STAGE', 2, '2026-06-26 11:00:00'),
(64, 9, 36, 'GROUP STAGE', 5, '2026-06-26 12:00:00'),
(65, 16, 22, 'GROUP STAGE', 14, '2026-06-26 13:00:00'),
(66, 30, 5, 'GROUP STAGE', 13, '2026-06-26 13:00:00'),
(67, 32, 17, 'GROUP STAGE', 11, '2026-06-27 10:00:00'),
(68, 11, 20, 'GROUP STAGE', 10, '2026-06-27 10:00:00'),
(69, 14, 48, 'GROUP STAGE', 7, '2026-06-27 12:30:00'),
(70, 10, 34, 'GROUP STAGE', 8, '2026-06-27 12:30:00'),
(71, 26, 2, 'GROUP STAGE', 4, '2026-06-27 14:00:00'),
(72, 1, 4, 'GROUP STAGE', 6, '2026-06-27 14:00:00'),
(73, 39, 8, 'ROUND OF 32', 16, '2026-06-28 05:00:00'),
(74, 7, 25, 'ROUND OF 32', 5, '2026-06-29 05:00:00'),
(75, 19, 33, 'ROUND OF 32', 9, '2026-06-29 09:30:00'),
(76, 29, 28, 'ROUND OF 32', 3, '2026-06-29 12:00:00'),
(77, 24, 31, 'ROUND OF 32', 4, '2026-06-30 05:00:00'),
(78, 18, 42, 'ROUND OF 32', 11, '2026-06-30 10:00:00'),
(79, 27, 15, 'ROUND OF 32', 1, '2026-06-30 12:00:00'),
(80, 17, 14, 'ROUND OF 32', 7, '2026-07-01 05:00:00'),
(81, 5, 38, 'ROUND OF 32', 14, '2026-07-01 06:00:00'),
(82, 46, 6, 'ROUND OF 32', 15, '2026-07-01 10:00:00'),
(83, 41, 4, 'ROUND OF 32', 16, '2026-07-02 05:00:00'),
(84, 34, 11, 'ROUND OF 32', 12, '2026-07-02 12:00:00'),
(85, 43, 1, 'ROUND OF 32', 13, '2026-07-02 13:00:00'),
(86, 3, 16, 'ROUND OF 32', 4, '2026-07-03 06:00:00'),
(87, 2, 9, 'ROUND OF 32', 8, '2026-07-03 11:00:00'),
(88, 10, 20, 'ROUND OF 32', 6, '2026-07-03 13:30:00'),
(89, 8, 28, 'ROUND OF 16', 5, '2026-07-04 05:00:00'),
(90, 33, 18, 'ROUND OF 16', 10, '2026-07-04 10:00:00'),
(91, 7, 31, 'ROUND OF 16', 11, '2026-07-05 09:00:00'),
(92, 27, 17, 'ROUND OF 16', 1, '2026-07-05 11:00:00'),
(93, 34, 41, 'ROUND OF 16', 4, '2026-07-06 07:00:00'),
(94, 46, 5, 'ROUND OF 16', 14, '2026-07-06 10:00:00'),
(95, 2, 16, 'ROUND OF 16', 7, '2026-07-07 05:00:00'),
(96, 43, 10, 'ROUND OF 16', 13, '2026-07-07 06:00:00'),
(97, 18, 28, 'QUARTER FINAL', 9, '2026-07-09 09:00:00'),
(98, 41, 5, 'QUARTER FINAL', 16, '2026-07-10 05:00:00'),
(99, 31, 17, 'QUARTER FINAL', 8, '2026-07-11 10:00:00'),
(100, 2, 43, 'QUARTER FINAL', 6, '2026-07-11 13:00:00'),
(101, 18, 41, 'SEMI FINAL', 4, '2026-07-14 07:00:00'),
(102, 17, 2, 'SEMI FINAL', 7, '2026-07-15 08:00:00'),
(103, 18, 17, 'THIRD PLACE', 8, '2026-07-18 10:00:00'),
(104, 41, 2, 'FINAL', 11, '2026-07-19 08:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `fixture_tickets`
--

CREATE TABLE `fixture_tickets` (
  `id` bigint UNSIGNED NOT NULL,
  `fixture_id` bigint UNSIGNED NOT NULL,
  `stadium_section_id` bigint UNSIGNED NOT NULL,
  `currency` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'USD',
  `price` double NOT NULL,
  `quota` int UNSIGNED NOT NULL,
  `remaining_quota` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `fixture_tickets`
--

INSERT INTO `fixture_tickets` (`id`, `fixture_id`, `stadium_section_id`, `currency`, `price`, `quota`, `remaining_quota`) VALUES
(1, 1, 1, 'USD', 1000, 80490, 80490),
(2, 1, 2, 'USD', 2000, 2000, 2000),
(3, 1, 3, 'USD', 4000, 500, 500),
(4, 1, 4, 'USD', 1000, 10, 10),
(5, 2, 5, 'USD', 1000, 45490, 45490),
(6, 2, 6, 'USD', 2000, 2000, 2000),
(7, 2, 7, 'USD', 4000, 500, 500),
(8, 2, 8, 'USD', 1000, 10, 10),
(9, 3, 45, 'USD', 1000, 42490, 42490),
(10, 3, 46, 'USD', 2000, 2000, 2000),
(11, 3, 47, 'USD', 4000, 500, 500),
(12, 3, 48, 'USD', 1000, 10, 10),
(13, 4, 61, 'USD', 1000, 67490, 67490),
(14, 4, 62, 'USD', 2000, 2000, 2000),
(15, 4, 63, 'USD', 4000, 500, 500),
(16, 4, 64, 'USD', 1000, 10, 10),
(17, 5, 57, 'USD', 1000, 68490, 68490),
(18, 5, 58, 'USD', 2000, 2000, 2000),
(19, 5, 59, 'USD', 4000, 500, 500),
(20, 5, 60, 'USD', 1000, 10, 10),
(21, 6, 41, 'USD', 1000, 79990, 79990),
(22, 6, 42, 'USD', 2000, 2000, 2000),
(23, 6, 43, 'USD', 4000, 500, 500),
(24, 6, 44, 'USD', 1000, 10, 10),
(25, 7, 49, 'USD', 1000, 51490, 51490),
(26, 7, 50, 'USD', 2000, 2000, 2000),
(27, 7, 51, 'USD', 4000, 500, 500),
(28, 7, 52, 'USD', 1000, 10, 10),
(29, 8, 33, 'USD', 1000, 62490, 62490),
(30, 8, 34, 'USD', 2000, 2000, 2000),
(31, 8, 35, 'USD', 4000, 500, 500),
(32, 8, 36, 'USD', 1000, 10, 10),
(33, 9, 17, 'USD', 1000, 69490, 69490),
(34, 9, 18, 'USD', 2000, 2000, 2000),
(35, 9, 19, 'USD', 4000, 500, 500),
(36, 9, 20, 'USD', 1000, 10, 10),
(37, 10, 13, 'USD', 1000, 91490, 91490),
(38, 10, 14, 'USD', 2000, 2000, 2000),
(39, 10, 15, 'USD', 4000, 500, 500),
(40, 10, 16, 'USD', 1000, 10, 10),
(41, 11, 37, 'USD', 1000, 66490, 66490),
(42, 11, 38, 'USD', 2000, 2000, 2000),
(43, 11, 39, 'USD', 4000, 500, 500),
(44, 11, 40, 'USD', 1000, 10, 10),
(45, 12, 9, 'USD', 1000, 50990, 50990),
(46, 12, 10, 'USD', 2000, 2000, 2000),
(47, 12, 11, 'USD', 4000, 500, 500),
(48, 12, 12, 'USD', 1000, 10, 10),
(49, 13, 25, 'USD', 1000, 72490, 72490),
(50, 13, 26, 'USD', 2000, 2000, 2000),
(51, 13, 27, 'USD', 4000, 500, 500),
(52, 13, 28, 'USD', 1000, 10, 10),
(53, 14, 53, 'USD', 1000, 66490, 66490),
(54, 14, 54, 'USD', 2000, 2000, 2000),
(55, 14, 55, 'USD', 4000, 500, 500),
(56, 14, 56, 'USD', 1000, 10, 10),
(57, 15, 29, 'USD', 1000, 62490, 62490),
(58, 15, 30, 'USD', 2000, 2000, 2000),
(59, 15, 31, 'USD', 4000, 500, 500),
(60, 15, 32, 'USD', 1000, 10, 10),
(61, 16, 61, 'USD', 1000, 67490, 67490),
(62, 16, 62, 'USD', 2000, 2000, 2000),
(63, 16, 63, 'USD', 4000, 500, 500),
(64, 16, 64, 'USD', 1000, 10, 10),
(65, 17, 41, 'USD', 1000, 79990, 79990),
(66, 17, 42, 'USD', 2000, 2000, 2000),
(67, 17, 43, 'USD', 4000, 500, 500),
(68, 17, 44, 'USD', 1000, 10, 10),
(69, 18, 33, 'USD', 1000, 62490, 62490),
(70, 18, 34, 'USD', 2000, 2000, 2000),
(71, 18, 35, 'USD', 4000, 500, 500),
(72, 18, 36, 'USD', 1000, 10, 10),
(73, 19, 21, 'USD', 1000, 70490, 70490),
(74, 19, 22, 'USD', 2000, 2000, 2000),
(75, 19, 23, 'USD', 4000, 500, 500),
(76, 19, 24, 'USD', 1000, 10, 10),
(77, 20, 57, 'USD', 1000, 68490, 68490),
(78, 20, 58, 'USD', 2000, 2000, 2000),
(79, 20, 59, 'USD', 4000, 500, 500),
(80, 20, 60, 'USD', 1000, 10, 10),
(81, 21, 17, 'USD', 1000, 69490, 69490),
(82, 21, 18, 'USD', 2000, 2000, 2000),
(83, 21, 19, 'USD', 4000, 500, 500),
(84, 21, 20, 'USD', 1000, 10, 10),
(85, 22, 13, 'USD', 1000, 91490, 91490),
(86, 22, 14, 'USD', 2000, 2000, 2000),
(87, 22, 15, 'USD', 4000, 500, 500),
(88, 22, 16, 'USD', 1000, 10, 10),
(89, 23, 45, 'USD', 1000, 42490, 42490),
(90, 23, 46, 'USD', 2000, 2000, 2000),
(91, 23, 47, 'USD', 4000, 500, 500),
(92, 23, 48, 'USD', 1000, 10, 10),
(93, 24, 1, 'USD', 1000, 80490, 80490),
(94, 24, 2, 'USD', 2000, 2000, 2000),
(95, 24, 3, 'USD', 4000, 500, 500),
(96, 24, 4, 'USD', 1000, 10, 10),
(97, 25, 61, 'USD', 1000, 67490, 67490),
(98, 25, 62, 'USD', 2000, 2000, 2000),
(99, 25, 63, 'USD', 4000, 500, 500),
(100, 25, 64, 'USD', 1000, 10, 10),
(101, 26, 25, 'USD', 1000, 72490, 72490),
(102, 26, 26, 'USD', 2000, 2000, 2000),
(103, 26, 27, 'USD', 4000, 500, 500),
(104, 26, 28, 'USD', 1000, 10, 10),
(105, 27, 49, 'USD', 1000, 51490, 51490),
(106, 27, 50, 'USD', 2000, 2000, 2000),
(107, 27, 51, 'USD', 4000, 500, 500),
(108, 27, 52, 'USD', 1000, 10, 10),
(109, 28, 5, 'USD', 1000, 45490, 45490),
(110, 28, 6, 'USD', 2000, 2000, 2000),
(111, 28, 7, 'USD', 4000, 500, 500),
(112, 28, 8, 'USD', 1000, 10, 10),
(113, 29, 53, 'USD', 1000, 66490, 66490),
(114, 29, 54, 'USD', 2000, 2000, 2000),
(115, 29, 55, 'USD', 4000, 500, 500),
(116, 29, 56, 'USD', 1000, 10, 10),
(117, 30, 33, 'USD', 1000, 62490, 62490),
(118, 30, 34, 'USD', 2000, 2000, 2000),
(119, 30, 35, 'USD', 4000, 500, 500),
(120, 30, 36, 'USD', 1000, 10, 10),
(121, 31, 57, 'USD', 1000, 68490, 68490),
(122, 31, 58, 'USD', 2000, 2000, 2000),
(123, 31, 59, 'USD', 4000, 500, 500),
(124, 31, 60, 'USD', 1000, 10, 10),
(125, 32, 37, 'USD', 1000, 66490, 66490),
(126, 32, 38, 'USD', 2000, 2000, 2000),
(127, 32, 39, 'USD', 4000, 500, 500),
(128, 32, 40, 'USD', 1000, 10, 10),
(129, 33, 17, 'USD', 1000, 69490, 69490),
(130, 33, 18, 'USD', 2000, 2000, 2000),
(131, 33, 19, 'USD', 4000, 500, 500),
(132, 33, 20, 'USD', 1000, 10, 10),
(133, 34, 45, 'USD', 1000, 42490, 42490),
(134, 34, 46, 'USD', 2000, 2000, 2000),
(135, 34, 47, 'USD', 4000, 500, 500),
(136, 34, 48, 'USD', 1000, 10, 10),
(137, 35, 21, 'USD', 1000, 70490, 70490),
(138, 35, 22, 'USD', 2000, 2000, 2000),
(139, 35, 23, 'USD', 4000, 500, 500),
(140, 35, 24, 'USD', 1000, 10, 10),
(141, 36, 9, 'USD', 1000, 50990, 50990),
(142, 36, 10, 'USD', 2000, 2000, 2000),
(143, 36, 11, 'USD', 4000, 500, 500),
(144, 36, 12, 'USD', 1000, 10, 10),
(145, 37, 25, 'USD', 1000, 72490, 72490),
(146, 37, 26, 'USD', 2000, 2000, 2000),
(147, 37, 27, 'USD', 4000, 500, 500),
(148, 37, 28, 'USD', 1000, 10, 10),
(149, 38, 61, 'USD', 1000, 67490, 67490),
(150, 38, 62, 'USD', 2000, 2000, 2000),
(151, 38, 63, 'USD', 4000, 500, 500),
(152, 38, 64, 'USD', 1000, 10, 10),
(153, 39, 49, 'USD', 1000, 51490, 51490),
(154, 39, 50, 'USD', 2000, 2000, 2000),
(155, 39, 51, 'USD', 4000, 500, 500),
(156, 39, 52, 'USD', 1000, 10, 10),
(157, 40, 29, 'USD', 1000, 62490, 62490),
(158, 40, 30, 'USD', 2000, 2000, 2000),
(159, 40, 31, 'USD', 4000, 500, 500),
(160, 40, 32, 'USD', 1000, 10, 10),
(161, 41, 13, 'USD', 1000, 91490, 91490),
(162, 41, 14, 'USD', 2000, 2000, 2000),
(163, 41, 15, 'USD', 4000, 500, 500),
(164, 41, 16, 'USD', 1000, 10, 10),
(165, 42, 37, 'USD', 1000, 66490, 66490),
(166, 42, 38, 'USD', 2000, 2000, 2000),
(167, 42, 39, 'USD', 4000, 500, 500),
(168, 42, 40, 'USD', 1000, 10, 10),
(169, 43, 41, 'USD', 1000, 79990, 79990),
(170, 43, 42, 'USD', 2000, 2000, 2000),
(171, 43, 43, 'USD', 4000, 500, 500),
(172, 43, 44, 'USD', 1000, 10, 10),
(173, 44, 57, 'USD', 1000, 68490, 68490),
(174, 44, 58, 'USD', 2000, 2000, 2000),
(175, 44, 59, 'USD', 4000, 500, 500),
(176, 44, 60, 'USD', 1000, 10, 10),
(177, 45, 17, 'USD', 1000, 69490, 69490),
(178, 45, 18, 'USD', 2000, 2000, 2000),
(179, 45, 19, 'USD', 4000, 500, 500),
(180, 45, 20, 'USD', 1000, 10, 10),
(181, 46, 33, 'USD', 1000, 62490, 62490),
(182, 46, 34, 'USD', 2000, 2000, 2000),
(183, 46, 35, 'USD', 4000, 500, 500),
(184, 46, 36, 'USD', 1000, 10, 10),
(185, 47, 45, 'USD', 1000, 42490, 42490),
(186, 47, 46, 'USD', 2000, 2000, 2000),
(187, 47, 47, 'USD', 4000, 500, 500),
(188, 47, 48, 'USD', 1000, 10, 10),
(189, 48, 5, 'USD', 1000, 45490, 45490),
(190, 48, 6, 'USD', 2000, 2000, 2000),
(191, 48, 7, 'USD', 4000, 500, 500),
(192, 48, 8, 'USD', 1000, 10, 10),
(193, 49, 53, 'USD', 1000, 66490, 66490),
(194, 49, 54, 'USD', 2000, 2000, 2000),
(195, 49, 55, 'USD', 4000, 500, 500),
(196, 49, 56, 'USD', 1000, 10, 10),
(197, 50, 49, 'USD', 1000, 51490, 51490),
(198, 50, 50, 'USD', 2000, 2000, 2000),
(199, 50, 51, 'USD', 4000, 500, 500),
(200, 50, 52, 'USD', 1000, 10, 10),
(201, 51, 25, 'USD', 1000, 72490, 72490),
(202, 51, 26, 'USD', 2000, 2000, 2000),
(203, 51, 27, 'USD', 4000, 500, 500),
(204, 51, 28, 'USD', 1000, 10, 10),
(205, 52, 29, 'USD', 1000, 62490, 62490),
(206, 52, 30, 'USD', 2000, 2000, 2000),
(207, 52, 31, 'USD', 4000, 500, 500),
(208, 52, 32, 'USD', 1000, 10, 10),
(209, 53, 1, 'USD', 1000, 80490, 80490),
(210, 53, 2, 'USD', 2000, 2000, 2000),
(211, 53, 3, 'USD', 4000, 500, 500),
(212, 53, 4, 'USD', 1000, 10, 10),
(213, 54, 9, 'USD', 1000, 50990, 50990),
(214, 54, 10, 'USD', 2000, 2000, 2000),
(215, 54, 11, 'USD', 4000, 500, 500),
(216, 54, 12, 'USD', 1000, 10, 10),
(217, 55, 37, 'USD', 1000, 66490, 66490),
(218, 55, 38, 'USD', 2000, 2000, 2000),
(219, 55, 39, 'USD', 4000, 500, 500),
(220, 55, 40, 'USD', 1000, 10, 10),
(221, 56, 41, 'USD', 1000, 79990, 79990),
(222, 56, 42, 'USD', 2000, 2000, 2000),
(223, 56, 43, 'USD', 4000, 500, 500),
(224, 56, 44, 'USD', 1000, 10, 10),
(225, 57, 13, 'USD', 1000, 91490, 91490),
(226, 57, 14, 'USD', 2000, 2000, 2000),
(227, 57, 15, 'USD', 4000, 500, 500),
(228, 57, 16, 'USD', 1000, 10, 10),
(229, 58, 21, 'USD', 1000, 70490, 70490),
(230, 58, 22, 'USD', 2000, 2000, 2000),
(231, 58, 23, 'USD', 4000, 500, 500),
(232, 58, 24, 'USD', 1000, 10, 10),
(233, 59, 61, 'USD', 1000, 67490, 67490),
(234, 59, 62, 'USD', 2000, 2000, 2000),
(235, 59, 63, 'USD', 4000, 500, 500),
(236, 59, 64, 'USD', 1000, 10, 10),
(237, 60, 57, 'USD', 1000, 68490, 68490),
(238, 60, 58, 'USD', 2000, 2000, 2000),
(239, 60, 59, 'USD', 4000, 500, 500),
(240, 60, 60, 'USD', 1000, 10, 10),
(241, 61, 45, 'USD', 1000, 42490, 42490),
(242, 61, 46, 'USD', 2000, 2000, 2000),
(243, 61, 47, 'USD', 4000, 500, 500),
(244, 61, 48, 'USD', 1000, 10, 10),
(245, 62, 33, 'USD', 1000, 62490, 62490),
(246, 62, 34, 'USD', 2000, 2000, 2000),
(247, 62, 35, 'USD', 4000, 500, 500),
(248, 62, 36, 'USD', 1000, 10, 10),
(249, 63, 5, 'USD', 1000, 45490, 45490),
(250, 63, 6, 'USD', 2000, 2000, 2000),
(251, 63, 7, 'USD', 4000, 500, 500),
(252, 63, 8, 'USD', 1000, 10, 10),
(253, 64, 17, 'USD', 1000, 69490, 69490),
(254, 64, 18, 'USD', 2000, 2000, 2000),
(255, 64, 19, 'USD', 4000, 500, 500),
(256, 64, 20, 'USD', 1000, 10, 10),
(257, 65, 53, 'USD', 1000, 66490, 66490),
(258, 65, 54, 'USD', 2000, 2000, 2000),
(259, 65, 55, 'USD', 4000, 500, 500),
(260, 65, 56, 'USD', 1000, 10, 10),
(261, 66, 49, 'USD', 1000, 51490, 51490),
(262, 66, 50, 'USD', 2000, 2000, 2000),
(263, 66, 51, 'USD', 4000, 500, 500),
(264, 66, 52, 'USD', 1000, 10, 10),
(265, 67, 41, 'USD', 1000, 79990, 79990),
(266, 67, 42, 'USD', 2000, 2000, 2000),
(267, 67, 43, 'USD', 4000, 500, 500),
(268, 67, 44, 'USD', 1000, 10, 10),
(269, 68, 37, 'USD', 1000, 66490, 66490),
(270, 68, 38, 'USD', 2000, 2000, 2000),
(271, 68, 39, 'USD', 4000, 500, 500),
(272, 68, 40, 'USD', 1000, 10, 10),
(273, 69, 25, 'USD', 1000, 72490, 72490),
(274, 69, 26, 'USD', 2000, 2000, 2000),
(275, 69, 27, 'USD', 4000, 500, 500),
(276, 69, 28, 'USD', 1000, 10, 10),
(277, 70, 29, 'USD', 1000, 62490, 62490),
(278, 70, 30, 'USD', 2000, 2000, 2000),
(279, 70, 31, 'USD', 4000, 500, 500),
(280, 70, 32, 'USD', 1000, 10, 10),
(281, 71, 13, 'USD', 1000, 91490, 91490),
(282, 71, 14, 'USD', 2000, 2000, 2000),
(283, 71, 15, 'USD', 4000, 500, 500),
(284, 71, 16, 'USD', 1000, 10, 10),
(285, 72, 21, 'USD', 1000, 70490, 70490),
(286, 72, 22, 'USD', 2000, 2000, 2000),
(287, 72, 23, 'USD', 4000, 500, 500),
(288, 72, 24, 'USD', 1000, 10, 10),
(289, 73, 61, 'USD', 2000, 67490, 67490),
(290, 73, 62, 'USD', 4000, 2000, 2000),
(291, 73, 63, 'USD', 8000, 500, 500),
(292, 73, 64, 'USD', 2000, 10, 10),
(293, 74, 17, 'USD', 2000, 69490, 69490),
(294, 74, 18, 'USD', 4000, 2000, 2000),
(295, 74, 19, 'USD', 8000, 500, 500),
(296, 74, 20, 'USD', 2000, 10, 10),
(297, 75, 33, 'USD', 2000, 62490, 62490),
(298, 75, 34, 'USD', 4000, 2000, 2000),
(299, 75, 35, 'USD', 8000, 500, 500),
(300, 75, 36, 'USD', 2000, 10, 10),
(301, 76, 9, 'USD', 2000, 50990, 50990),
(302, 76, 10, 'USD', 4000, 2000, 2000),
(303, 76, 11, 'USD', 8000, 500, 500),
(304, 76, 12, 'USD', 2000, 10, 10),
(305, 77, 13, 'USD', 2000, 91490, 91490),
(306, 77, 14, 'USD', 4000, 2000, 2000),
(307, 77, 15, 'USD', 8000, 500, 500),
(308, 77, 16, 'USD', 2000, 10, 10),
(309, 78, 41, 'USD', 2000, 79990, 79990),
(310, 78, 42, 'USD', 4000, 2000, 2000),
(311, 78, 43, 'USD', 8000, 500, 500),
(312, 78, 44, 'USD', 2000, 10, 10),
(313, 79, 1, 'USD', 2000, 80490, 80490),
(314, 79, 2, 'USD', 4000, 2000, 2000),
(315, 79, 3, 'USD', 8000, 500, 500),
(316, 79, 4, 'USD', 2000, 10, 10),
(317, 80, 25, 'USD', 2000, 72490, 72490),
(318, 80, 26, 'USD', 4000, 2000, 2000),
(319, 80, 27, 'USD', 8000, 500, 500),
(320, 80, 28, 'USD', 2000, 10, 10),
(321, 81, 53, 'USD', 2000, 66490, 66490),
(322, 81, 54, 'USD', 4000, 2000, 2000),
(323, 81, 55, 'USD', 8000, 500, 500),
(324, 81, 56, 'USD', 2000, 10, 10),
(325, 82, 57, 'USD', 2000, 68490, 68490),
(326, 82, 58, 'USD', 4000, 2000, 2000),
(327, 82, 59, 'USD', 8000, 500, 500),
(328, 82, 60, 'USD', 2000, 10, 10),
(329, 83, 61, 'USD', 2000, 67490, 67490),
(330, 83, 62, 'USD', 4000, 2000, 2000),
(331, 83, 63, 'USD', 8000, 500, 500),
(332, 83, 64, 'USD', 2000, 10, 10),
(333, 84, 45, 'USD', 2000, 42490, 42490),
(334, 84, 46, 'USD', 4000, 2000, 2000),
(335, 84, 47, 'USD', 8000, 500, 500),
(336, 84, 48, 'USD', 2000, 10, 10),
(337, 85, 49, 'USD', 2000, 51490, 51490),
(338, 85, 50, 'USD', 4000, 2000, 2000),
(339, 85, 51, 'USD', 8000, 500, 500),
(340, 85, 52, 'USD', 2000, 10, 10),
(341, 86, 13, 'USD', 2000, 91490, 91490),
(342, 86, 14, 'USD', 4000, 2000, 2000),
(343, 86, 15, 'USD', 8000, 500, 500),
(344, 86, 16, 'USD', 2000, 10, 10),
(345, 87, 29, 'USD', 2000, 62490, 62490),
(346, 87, 30, 'USD', 4000, 2000, 2000),
(347, 87, 31, 'USD', 8000, 500, 500),
(348, 87, 32, 'USD', 2000, 10, 10),
(349, 88, 21, 'USD', 2000, 70490, 70490),
(350, 88, 22, 'USD', 4000, 2000, 2000),
(351, 88, 23, 'USD', 8000, 500, 500),
(352, 88, 24, 'USD', 2000, 10, 10),
(353, 89, 17, 'USD', 4000, 69490, 69490),
(354, 89, 18, 'USD', 8000, 2000, 2000),
(355, 89, 19, 'USD', 16000, 500, 500),
(356, 89, 20, 'USD', 4000, 10, 10),
(357, 90, 37, 'USD', 4000, 66490, 66490),
(358, 90, 38, 'USD', 8000, 2000, 2000),
(359, 90, 39, 'USD', 16000, 500, 500),
(360, 90, 40, 'USD', 4000, 10, 10),
(361, 91, 41, 'USD', 4000, 79990, 79990),
(362, 91, 42, 'USD', 8000, 2000, 2000),
(363, 91, 43, 'USD', 16000, 500, 500),
(364, 91, 44, 'USD', 4000, 10, 10),
(365, 92, 1, 'USD', 4000, 80490, 80490),
(366, 92, 2, 'USD', 8000, 2000, 2000),
(367, 92, 3, 'USD', 16000, 500, 500),
(368, 92, 4, 'USD', 4000, 10, 10),
(369, 93, 13, 'USD', 4000, 91490, 91490),
(370, 93, 14, 'USD', 8000, 2000, 2000),
(371, 93, 15, 'USD', 16000, 500, 500),
(372, 93, 16, 'USD', 4000, 10, 10),
(373, 94, 53, 'USD', 4000, 66490, 66490),
(374, 94, 54, 'USD', 8000, 2000, 2000),
(375, 94, 55, 'USD', 16000, 500, 500),
(376, 94, 56, 'USD', 4000, 10, 10),
(377, 95, 25, 'USD', 4000, 72490, 72490),
(378, 95, 26, 'USD', 8000, 2000, 2000),
(379, 95, 27, 'USD', 16000, 500, 500),
(380, 95, 28, 'USD', 4000, 10, 10),
(381, 96, 49, 'USD', 4000, 51490, 51490),
(382, 96, 50, 'USD', 8000, 2000, 2000),
(383, 96, 51, 'USD', 16000, 500, 500),
(384, 96, 52, 'USD', 4000, 10, 10),
(385, 97, 33, 'USD', 8000, 62490, 62490),
(386, 97, 34, 'USD', 16000, 2000, 2000),
(387, 97, 35, 'USD', 32000, 500, 500),
(388, 97, 36, 'USD', 8000, 10, 10),
(389, 98, 61, 'USD', 8000, 67490, 67490),
(390, 98, 62, 'USD', 16000, 2000, 2000),
(391, 98, 63, 'USD', 32000, 500, 500),
(392, 98, 64, 'USD', 8000, 10, 10),
(393, 99, 29, 'USD', 8000, 62490, 62490),
(394, 99, 30, 'USD', 16000, 2000, 2000),
(395, 99, 31, 'USD', 32000, 500, 500),
(396, 99, 32, 'USD', 8000, 10, 10),
(397, 100, 21, 'USD', 8000, 70490, 70490),
(398, 100, 22, 'USD', 16000, 2000, 2000),
(399, 100, 23, 'USD', 32000, 500, 500),
(400, 100, 24, 'USD', 8000, 10, 10),
(401, 101, 13, 'USD', 10000, 91490, 91490),
(402, 101, 14, 'USD', 20000, 2000, 2000),
(403, 101, 15, 'USD', 40000, 500, 500),
(404, 101, 16, 'USD', 10000, 10, 10),
(405, 102, 25, 'USD', 10000, 72490, 72490),
(406, 102, 26, 'USD', 20000, 2000, 2000),
(407, 102, 27, 'USD', 40000, 500, 500),
(408, 102, 28, 'USD', 10000, 10, 10),
(409, 103, 29, 'USD', 8000, 62490, 62490),
(410, 103, 30, 'USD', 16000, 2000, 2000),
(411, 103, 31, 'USD', 32000, 500, 500),
(412, 103, 32, 'USD', 8000, 10, 10),
(413, 104, 41, 'USD', 14000, 79990, 79990),
(414, 104, 42, 'USD', 28000, 2000, 2000),
(415, 104, 43, 'USD', 56000, 500, 500),
(416, 104, 44, 'USD', 14000, 10, 10);

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint UNSIGNED NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint UNSIGNED NOT NULL,
  `reserved_at` int UNSIGNED DEFAULT NULL,
  `available_at` int UNSIGNED NOT NULL,
  `created_at` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `total_jobs` int NOT NULL,
  `pending_jobs` int NOT NULL,
  `failed_jobs` int NOT NULL,
  `failed_job_ids` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `options` mediumtext COLLATE utf8mb4_unicode_ci,
  `cancelled_at` int DEFAULT NULL,
  `created_at` int NOT NULL,
  `finished_at` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int UNSIGNED NOT NULL,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2026_07_18_164003_create_teams_table', 1),
(5, '2026_07_18_164008_create_stadiums_table', 1),
(6, '2026_07_18_164015_create_stadium_sections_table', 1),
(7, '2026_07_18_164103_create_fixtures_table', 1),
(8, '2026_07_18_164139_create_fixture_tickets_table', 1),
(9, '2026_07_18_164146_create_bookings_table', 1),
(10, '2026_07_18_181430_create_personal_access_tokens_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint UNSIGNED NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `stadiums`
--

CREATE TABLE `stadiums` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `city` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `capacity` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stadiums`
--

INSERT INTO `stadiums` (`id`, `name`, `city`, `capacity`) VALUES
(1, 'Mexico City Stadium', 'Mexico City', 83000),
(2, 'Estadio Guadalajara', 'Guadalajara (Zapopan)', 48000),
(3, 'Estadio Monterrey', 'Monterrey (Guadalupe)', 53500),
(4, 'Dallas Stadium', 'Dallas (Arlington, Texas)', 94000),
(5, 'Houston Stadium', 'Houston', 72000),
(6, 'Kansas City Stadium', 'Kansas City', 73000),
(7, 'Atlanta Stadium', 'Atlanta', 75000),
(8, 'Miami Stadium', 'Miami (Miami Gardens)', 65000),
(9, 'Boston Stadium', 'Boston (Foxborough)', 65000),
(10, 'Philadelphia Stadium', 'Philadelphia', 69000),
(11, 'New York/New Jersey Stadium', 'New York/New Jersey (East Rutherford)', 82500),
(12, 'Toronto Stadium', 'Toronto', 45000),
(13, 'BC Place Vancouver', 'Vancouver', 54000),
(14, 'Seattle Stadium', 'Seattle', 69000),
(15, 'San Francisco Bay Area Stadium', 'San Francisco Bay Area (Santa Clara)', 71000),
(16, 'Los Angeles Stadium', 'Los Angeles (Inglewood)', 70000);

-- --------------------------------------------------------

--
-- Table structure for table `stadium_sections`
--

CREATE TABLE `stadium_sections` (
  `id` bigint UNSIGNED NOT NULL,
  `stadium_id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `capacity` int UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `stadium_sections`
--

INSERT INTO `stadium_sections` (`id`, `stadium_id`, `name`, `capacity`) VALUES
(1, 1, 'Regular', 80490),
(2, 1, 'Premium', 2000),
(3, 1, 'VIP', 500),
(4, 1, 'Accessible', 10),
(5, 2, 'Regular', 45490),
(6, 2, 'Premium', 2000),
(7, 2, 'VIP', 500),
(8, 2, 'Accessible', 10),
(9, 3, 'Regular', 50990),
(10, 3, 'Premium', 2000),
(11, 3, 'VIP', 500),
(12, 3, 'Accessible', 10),
(13, 4, 'Regular', 91490),
(14, 4, 'Premium', 2000),
(15, 4, 'VIP', 500),
(16, 4, 'Accessible', 10),
(17, 5, 'Regular', 69490),
(18, 5, 'Premium', 2000),
(19, 5, 'VIP', 500),
(20, 5, 'Accessible', 10),
(21, 6, 'Regular', 70490),
(22, 6, 'Premium', 2000),
(23, 6, 'VIP', 500),
(24, 6, 'Accessible', 10),
(25, 7, 'Regular', 72490),
(26, 7, 'Premium', 2000),
(27, 7, 'VIP', 500),
(28, 7, 'Accessible', 10),
(29, 8, 'Regular', 62490),
(30, 8, 'Premium', 2000),
(31, 8, 'VIP', 500),
(32, 8, 'Accessible', 10),
(33, 9, 'Regular', 62490),
(34, 9, 'Premium', 2000),
(35, 9, 'VIP', 500),
(36, 9, 'Accessible', 10),
(37, 10, 'Regular', 66490),
(38, 10, 'Premium', 2000),
(39, 10, 'VIP', 500),
(40, 10, 'Accessible', 10),
(41, 11, 'Regular', 79990),
(42, 11, 'Premium', 2000),
(43, 11, 'VIP', 500),
(44, 11, 'Accessible', 10),
(45, 12, 'Regular', 42490),
(46, 12, 'Premium', 2000),
(47, 12, 'VIP', 500),
(48, 12, 'Accessible', 10),
(49, 13, 'Regular', 51490),
(50, 13, 'Premium', 2000),
(51, 13, 'VIP', 500),
(52, 13, 'Accessible', 10),
(53, 14, 'Regular', 66490),
(54, 14, 'Premium', 2000),
(55, 14, 'VIP', 500),
(56, 14, 'Accessible', 10),
(57, 15, 'Regular', 68490),
(58, 15, 'Premium', 2000),
(59, 15, 'VIP', 500),
(60, 15, 'Accessible', 10),
(61, 16, 'Regular', 67490),
(62, 16, 'Premium', 2000),
(63, 16, 'VIP', 500),
(64, 16, 'Accessible', 10);

-- --------------------------------------------------------

--
-- Table structure for table `teams`
--

CREATE TABLE `teams` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `flag` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `teams`
--

INSERT INTO `teams` (`id`, `name`, `code`, `flag`) VALUES
(1, 'Algeria', 'ALG', '🇩🇿'),
(2, 'Argentina', 'ARG', '🇦🇷'),
(3, 'Australia', 'AUS', '🇦🇺'),
(4, 'Austria', 'AUT', '🇦🇹'),
(5, 'Belgium', 'BEL', '🇧🇪'),
(6, 'Bosnia and Herzegovina', 'BIH', '🇧🇦'),
(7, 'Brazil', 'BRA', '🇧🇷'),
(8, 'Canada', 'CAN', '🇨🇦'),
(9, 'Cape Verde', 'CPV', '🇨🇻'),
(10, 'Colombia', 'COL', '🇨🇴'),
(11, 'Croatia', 'CRO', '🇭🇷'),
(12, 'Curacao', 'CUW', '🇨🇼'),
(13, 'Czechia', 'CZE', '🇨🇿'),
(14, 'DR Congo', 'COD', '🇨🇩'),
(15, 'Ecuador', 'ECU', '🇪🇨'),
(16, 'Egypt', 'EGY', '🇪🇬'),
(17, 'England', 'ENG', '🏴󠁧󠁢󠁥󠁮󠁧󠁿'),
(18, 'France', 'FRA', '🇫🇷'),
(19, 'Germany', 'GER', '🇩🇪'),
(20, 'Ghana', 'GHA', '🇬🇭'),
(21, 'Haiti', 'HAI', '🇭🇹'),
(22, 'Iran', 'IRN', '🇮🇷'),
(23, 'Iraq', 'IRQ', '🇮🇶'),
(24, 'Ivory Coast', 'CIV', '🇨🇮'),
(25, 'Japan', 'JPN', '🇯🇵'),
(26, 'Jordan', 'JOR', '🇯🇴'),
(27, 'Mexico', 'MEX', '🇲🇽'),
(28, 'Morocco', 'MAR', '🇲🇦'),
(29, 'Netherlands', 'NED', '🇳🇱'),
(30, 'New Zealand', 'NZL', '🇳🇿'),
(31, 'Norway', 'NOR', '🇳🇴'),
(32, 'Panama', 'PAN', '🇵🇦'),
(33, 'Paraguay', 'PAR', '🇵🇾'),
(34, 'Portugal', 'POR', '🇵🇹'),
(35, 'Qatar', 'QAT', '🇶🇦'),
(36, 'Saudi Arabia', 'KSA', '🇸🇦'),
(37, 'Scotland', 'SCO', '🏴󠁧󠁢󠁳󠁣󠁴󠁿'),
(38, 'Senegal', 'SEN', '🇸🇳'),
(39, 'South Africa', 'RSA', '🇿🇦'),
(40, 'South Korea', 'KOR', '🇰🇷'),
(41, 'Spain', 'ESP', '🇪🇸'),
(42, 'Sweden', 'SWE', '🇸🇪'),
(43, 'Switzerland', 'SUI', '🇨🇭'),
(44, 'Tunisia', 'TUN', '🇹🇳'),
(45, 'Turkey', 'TUR', '🇹🇷'),
(46, 'United States', 'USA', '🇺🇸'),
(47, 'Uruguay', 'URU', '🇺🇾'),
(48, 'Uzbekistan', 'UZB', '🇺🇿');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint UNSIGNED NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT '0',
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `is_admin`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'admin@webtech.id', NULL, '$2y$12$8rGe3R0k6XqfBmEnvDqNduDaOQTCo6VSwJjALxX51ZCi5vwnw9gMm', 1, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(2, 'John Doe', 'user1@webtech.id', NULL, '$2y$12$pyoeqDRstzZHtbhPtfwY9O5w2hwIEdXtHqgbYMzNduivRzzFZIPJu', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(3, 'Richard Roe', 'user2@webtech.id', NULL, '$2y$12$zL2kBwk3aRRW9pSSP.puvOqUggWrGYrsd66P.YvkLYxsSGA1u5yU6', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(4, 'Jane Poe', 'user3@webtech.id', NULL, '$2y$12$qqOuFv4Jn.Mt2e2vQNRuJu6Xevz8ti9o0VlTr84NPfxbtkIP6Db8a', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(5, 'Joe Khawi', 'user4@webtech.id', NULL, '$2y$12$J9aCF0b0prSsEbhPP0qU4e5mt3o3r1EDtWTjL3O1IzhCTYDlvrSIm', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(6, 'Prabu Woe', 'user5@webtech.id', NULL, '$2y$12$9ghvK04L5d.GB5PLmh1FVuEK/mdPqKzWY/RxUPj7gYRouBGcVHxqS', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06'),
(7, 'Purba Yang', 'user6@webtech.id', NULL, '$2y$12$jdrCTW7fYP66evC6o80bde4sAxxicYmh3kSB0pa1y/h7LDlCWM1zq', 0, NULL, '2026-07-27 07:19:06', '2026-07-27 07:19:06');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `bookings_booking_reference_unique` (`booking_reference`),
  ADD KEY `bookings_user_id_foreign` (`user_id`),
  ADD KEY `bookings_fixture_ticket_id_foreign` (`fixture_ticket_id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_expiration_index` (`expiration`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`),
  ADD KEY `cache_locks_expiration_index` (`expiration`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  ADD KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`);

--
-- Indexes for table `fixtures`
--
ALTER TABLE `fixtures`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fixtures_stadium_id_foreign` (`stadium_id`),
  ADD KEY `fixtures_home_team_id_foreign` (`home_team_id`),
  ADD KEY `fixtures_away_team_id_foreign` (`away_team_id`);

--
-- Indexes for table `fixture_tickets`
--
ALTER TABLE `fixture_tickets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fixture_tickets_fixture_id_foreign` (`fixture_id`),
  ADD KEY `fixture_tickets_stadium_section_id_foreign` (`stadium_section_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `stadiums`
--
ALTER TABLE `stadiums`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `stadium_sections`
--
ALTER TABLE `stadium_sections`
  ADD PRIMARY KEY (`id`),
  ADD KEY `stadium_sections_stadium_id_foreign` (`stadium_id`);

--
-- Indexes for table `teams`
--
ALTER TABLE `teams`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `fixtures`
--
ALTER TABLE `fixtures`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=105;

--
-- AUTO_INCREMENT for table `fixture_tickets`
--
ALTER TABLE `fixture_tickets`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=417;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `stadiums`
--
ALTER TABLE `stadiums`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `stadium_sections`
--
ALTER TABLE `stadium_sections`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

--
-- AUTO_INCREMENT for table `teams`
--
ALTER TABLE `teams`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_fixture_ticket_id_foreign` FOREIGN KEY (`fixture_ticket_id`) REFERENCES `fixture_tickets` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `bookings_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `fixtures`
--
ALTER TABLE `fixtures`
  ADD CONSTRAINT `fixtures_away_team_id_foreign` FOREIGN KEY (`away_team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fixtures_home_team_id_foreign` FOREIGN KEY (`home_team_id`) REFERENCES `teams` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fixtures_stadium_id_foreign` FOREIGN KEY (`stadium_id`) REFERENCES `stadiums` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `fixture_tickets`
--
ALTER TABLE `fixture_tickets`
  ADD CONSTRAINT `fixture_tickets_fixture_id_foreign` FOREIGN KEY (`fixture_id`) REFERENCES `fixtures` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fixture_tickets_stadium_section_id_foreign` FOREIGN KEY (`stadium_section_id`) REFERENCES `stadium_sections` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `stadium_sections`
--
ALTER TABLE `stadium_sections`
  ADD CONSTRAINT `stadium_sections_stadium_id_foreign` FOREIGN KEY (`stadium_id`) REFERENCES `stadiums` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
