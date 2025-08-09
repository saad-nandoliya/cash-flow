-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 14, 2025 at 12:41 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `valudaaa_cash_flow`
--

-- --------------------------------------------------------

--
-- Table structure for table `cf_auth_info`
--

CREATE TABLE `cf_auth_info` (
  `id` int(11) NOT NULL,
  `name` tinytext NOT NULL,
  `number` tinytext NOT NULL,
  `email` tinytext NOT NULL,
  `username` tinytext NOT NULL,
  `password` tinytext NOT NULL,
  `is_admin` int(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_auth_info`
--

INSERT INTO `cf_auth_info` (`id`, `name`, `number`, `email`, `username`, `password`, `is_admin`) VALUES
(1, 'Rizvan', '7698648215', '', 'rizvan123', 'rizvan123', 0),
(23, 'Admin', '', '', 'admin', 'admin', 1),
(26, 'Hafiz', '', '', 'hafiz', 'hafiz', 0),
(36, 'ahmad', '', '', 'ahmad', '123', 0),
(38, 'aman', '8055830482', '', 'mohammad', '123', 1),
(39, 'dr muhamad', '', '', 'hello', '123', 0),
(41, 'ahmad', '7862989188', 'dhukamuhammad93@gmail.com', 'Mohammads', '123', 1);

-- --------------------------------------------------------

--
-- Table structure for table `cf_borrow_payment`
--

CREATE TABLE `cf_borrow_payment` (
  `id` int(11) NOT NULL,
  `amount` int(11) NOT NULL,
  `date` date NOT NULL,
  `note` tinytext NOT NULL,
  `m_id` int(11) NOT NULL,
  `bail_m_id` int(11) NOT NULL,
  `bail_m_id2` int(11) NOT NULL,
  `given_by` tinytext NOT NULL,
  `given_user` tinytext NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_borrow_payment`
--

INSERT INTO `cf_borrow_payment` (`id`, `amount`, `date`, `note`, `m_id`, `bail_m_id`, `bail_m_id2`, `given_by`, `given_user`) VALUES
(21, 8999, '2023-08-23', '', 15, 46, 0, 'nofal', 'admin'),
(22, 8999, '2023-08-23', '', 15, 14, 0, 'nofal', 'basannofal'),
(23, 50000, '2023-08-27', '', 21, 17, 0, 'self', 'basannofal'),
(30, 25000, '2023-09-07', '', 30, 17, 0, 'self', 'basannofal'),
(37, 9000, '2023-09-09', '', 14, 25, 0, 'nofal', 'basannofal'),
(41, 25000, '2023-10-09', 'test mate aapel', 46, 45, 0, 'self', 'admin'),
(42, 25000, '2023-11-18', '', 48, 45, 0, 'admin', 'admin'),
(43, 50000, '2024-10-04', '', 49, 46, 0, 'admin', 'admin'),
(44, 30000, '2024-10-05', '', 49, 46, 17, 'admin', 'admin'),
(46, 100, '2025-01-28', 'this is note book', 45, 46, 46, 'admin', 'admin'),
(47, 50000, '2025-01-28', 'this is note book', 51, 50, 50, 'admin', 'admin'),
(52, 50000, '2025-02-06', 'this is note book', 14, 56, 47, 'admin', 'admin'),
(53, 50000, '2025-02-06', 'this is note book', 14, 56, 45, 'admin', 'admin'),
(58, 50000, '2025-02-04', 'this is note book', 14, 47, 56, 'admin', 'mohammad'),
(61, 50000, '2025-02-02', '', 15, 50, 14, 'mohammad', 'mohammad'),
(85, 50000, '2025-02-07', '', 15, 45, 0, 'mohammad', 'mohammad'),
(86, 50000, '2025-02-07', '', 15, 56, 21, 'mohammad', 'mohammad'),
(87, 50000, '2025-02-07', '', 15, 15, 0, 'mohammad', 'mohammad'),
(88, 50000, '2025-02-07', '', 15, 14, 0, 'mohammad', 'mohammad'),
(89, 50000, '2025-02-07', '', 15, 14, 0, 'mohammad', 'mohammad'),
(91, 1000, '2025-02-07', '', 57, 46, 0, 'admin', 'admin'),
(92, 1000, '2025-02-07', '', 57, 30, 0, 'mohammad', 'mohammad'),
(93, 10000, '2025-02-26', 'this is note book', 64, 50, 0, 'mohammad', 'mohammad'),
(94, 10000, '2025-02-27', '', 64, 50, 0, 'mohammad', 'mohammad'),
(95, 10000, '2025-02-27', '', 64, 50, 0, 'mohammad', 'mohammad'),
(96, 10000, '2025-02-27', '', 64, 50, 0, 'mohammad', 'mohammad'),
(97, 10000, '2025-02-27', '', 64, 50, 0, 'mohammad', 'mohammad'),
(98, 10000, '2025-03-01', '', 65, 46, 49, 'admin', 'admin'),
(99, 50000, '2025-03-04', 'this is note book', 56, 56, 0, 'ahmad', 'ahmad'),
(100, 50000, '2025-03-04', 'this is note book', 51, 56, 46, 'ahmad', 'ahmad'),
(109, 100, '2025-03-05', 'this is note book', 65, 14, 56, 'ahmad', 'ahmad'),
(110, 100, '2025-02-26', '', 65, 21, 0, 'ahmad', 'ahmad'),
(111, 100, '2025-03-02', '', 65, 47, 0, 'ahmad', 'ahmad');

-- --------------------------------------------------------

--
-- Table structure for table `cf_category`
--

CREATE TABLE `cf_category` (
  `id` int(11) NOT NULL,
  `name` tinytext NOT NULL,
  `sub_category` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_category`
--

INSERT INTO `cf_category` (`id`, `name`, `sub_category`) VALUES
(1, 'zakat', 177),
(2, 'lillah', 189),
(106, 'QARZ', 0),
(108, 'ahmad', 1),
(177, 'amans', 106);

-- --------------------------------------------------------

--
-- Table structure for table `cf_deposit_borrowed_payment`
--

CREATE TABLE `cf_deposit_borrowed_payment` (
  `id` int(11) NOT NULL,
  `amount` int(11) NOT NULL,
  `deposite_by` tinytext NOT NULL,
  `mobile_no` tinytext NOT NULL,
  `collected_by` tinytext NOT NULL,
  `collected_user` tinytext NOT NULL,
  `date` date NOT NULL,
  `note` tinytext NOT NULL,
  `m_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_deposit_borrowed_payment`
--

INSERT INTO `cf_deposit_borrowed_payment` (`id`, `amount`, `deposite_by`, `mobile_no`, `collected_by`, `collected_user`, `date`, `note`, `m_id`) VALUES
(53, 600, 'nofal', '9023883909', 'nofal', 'basannofal', '2023-09-06', '', 14),
(66, 1000, 'helllo', '8799019880', 'admin', 'basannofal', '2025-02-03', 'this is note book', 14),
(69, 900, 'nofal', '9023883909', 'self', 'basannofal', '2023-08-09', 'this is note', 14),
(71, 100, 'nofal', '', 'Self', 'basannofal', '2023-09-10', 'nofal', 14),
(73, 5000, 'self', '87877778', 'Mo.Rizwan', 'admin', '2023-10-09', '', 46),
(75, 2500, 'Mo.Mohsin ', '', 'admin', 'admin', '2023-11-18', '', 48),
(76, 3000, 'Mo.Mohsin ', '', 'rizvan123', 'rizvan123', '2023-11-18', '', 48),
(77, 10000, 'aakib', '', 'admin', 'admin', '2024-10-04', '', 49),
(78, 30000, 'self', '8799019880', 'admin', 'admin', '2025-01-28', 'this is note book', 51),
(80, 5000, 'hafiz', '8799019880', 'rizvan123', 'rizvan123', '2025-02-04', 'this is note book', 51),
(81, 100, 'hafiz', '8799019880', 'hello', 'rizvan123', '2025-02-04', 'this is note book', 51),
(87, 100, 'aman', '8799022341', 'mohammad', 'admin', '2025-02-01', 'hello', 14),
(88, 50000, 'aman', '8799019883', 'admin', 'admin', '2025-02-05', 'this is note book', 56),
(89, 50000, 'aman', '8799019880', 'admin', 'mohammad', '2025-02-04', 'this is note book', 14),
(103, 500, 'aman', '8799019880', 'mohammad', 'mohammad', '2025-02-07', 'this is note book', 57),
(104, 500, 'aman', '8799019880', 'mohammad', 'ahmad', '2025-02-06', 'this is note book', 57),
(108, 20000, 'aman', '8799019880', 'admin', 'mohammad', '2025-02-09', 'this is note book', 30),
(114, 10000, 'aman', '', 'mohammad', 'mohammad', '2025-02-11', '', 21),
(115, 30000, 'aman', '', 'mohammad', 'mohammad', '2025-02-11', '', 21),
(116, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(117, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(118, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(119, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(120, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(121, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(122, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(123, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(124, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(125, 5000, 'mohammad', '', 'mohammad', 'mohammad', '2025-02-27', '', 64),
(126, 1000, 'aakib', '', 'admin', 'admin', '2025-03-03', '', 65);

-- --------------------------------------------------------

--
-- Table structure for table `cf_main_payment`
--

CREATE TABLE `cf_main_payment` (
  `id` int(11) NOT NULL,
  `amount` int(11) NOT NULL,
  `collected_by` tinytext NOT NULL,
  `collected_user` tinytext NOT NULL,
  `date` date NOT NULL,
  `note` tinytext NOT NULL,
  `m_id` int(11) NOT NULL,
  `c_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_main_payment`
--

INSERT INTO `cf_main_payment` (`id`, `amount`, `collected_by`, `collected_user`, `date`, `note`, `m_id`, `c_id`) VALUES
(19, 9000, 'nofal', 'basannofal', '2023-08-25', '', 15, 1),
(21, 9000, 'nofal', 'basannofal', '2023-08-25', '', 15, 1),
(22, 9000, 'nofal', 'basannofal', '2023-08-26', '', 17, 1),
(23, 9000, 'nofal', 'basannofal', '2023-08-26', '', 17, 1),
(24, 3322, 'nofal', 'basannofal', '2023-08-26', '', 17, 1),
(25, 3322, 'nofal', 'basannofal', '2023-08-26', '', 17, 1),
(32, 10000, 'nofal', 'basannofal', '2023-08-27', '', 21, 2),
(34, 9000, 'nofal', 'basannofal', '2023-08-27', '', 15, 1),
(35, 9000, 'nofal', 'basannofal', '2023-08-27', '', 17, 1),
(36, 9000, 'nofal', 'mohammad', '2023-08-26', '', 17, 2),
(37, 10000, 'mohsin', 'basannofal', '2023-08-27', '', 21, 2),
(48, 100000, 'nofal', 'basannofal', '2023-09-07', '', 30, 2),
(50, 90, 'nofl', 'basannofal', '2023-09-09', '', 14, 1),
(53, 100, 'nofal', 'basannofal', '2023-09-09', '', 14, 2),
(54, 90000, 'nofal', 'basannofal', '2023-09-09', '', 14, 1),
(57, 25000, 'SAHARA', 'admin', '2023-10-03', '', 45, 106),
(58, 100000, 'mo.rizwan', 'admin', '2023-10-09', 'lillah mate', 46, 2),
(59, 20000, 'aakib', 'admin', '2023-10-18', '', 46, 106),
(60, 100000, 'admin', 'admin', '2023-11-18', '', 48, 106),
(61, 50000, 'admin', 'admin', '2024-10-04', '', 49, 1),
(62, 10000, 'admin', 'admin', '2024-10-04', '', 49, 2),
(64, 50000, 'admin', 'admin', '2025-01-28', 'this is note book', 51, 2),
(72, 1000, 'admin', 'admin', '2025-02-07', 'this is note book', 57, 1),
(74, 20000, 'mohammad', 'mohammad', '2025-02-27', '', 64, 1),
(75, 20000, 'mohammad', 'mohammad', '2025-02-27', '', 64, 2),
(76, 20000, 'mohammad', 'mohammad', '2025-02-27', '', 64, 106),
(77, 20000, 'mohammad', 'mohammad', '2025-02-27', '', 64, 2),
(78, 20000, 'mohammad', 'mohammad', '2025-02-27', '', 64, 1),
(80, 10000, 'admin', 'admin', '2025-03-03', '', 65, 106),
(82, 100, 'admin', 'admin', '2025-03-07', 'this is note book', 14, 1),
(83, 100, 'admin', 'admin', '2025-03-07', '', 14, 2);

-- --------------------------------------------------------

--
-- Table structure for table `cf_main_payment_return`
--

CREATE TABLE `cf_main_payment_return` (
  `id` int(11) NOT NULL,
  `amount` int(11) NOT NULL,
  `return_by` tinytext NOT NULL,
  `returned_user` tinytext NOT NULL,
  `date` date NOT NULL,
  `withdrawer_name` tinytext NOT NULL,
  `mobile_no` tinytext NOT NULL,
  `note` tinytext NOT NULL,
  `m_id` int(11) NOT NULL,
  `c_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_main_payment_return`
--

INSERT INTO `cf_main_payment_return` (`id`, `amount`, `return_by`, `returned_user`, `date`, `withdrawer_name`, `mobile_no`, `note`, `m_id`, `c_id`) VALUES
(5, 7000, 'xyz', 'basannofal', '2023-09-06', 'xyz', '9023789087', '', 14, 1),
(19, 90, 'nofal', 'basannofal', '2023-08-26', 'nofal', '2147483647', '', 14, 1),
(21, 3000, 'nofal', 'basannofal', '2023-08-27', 'nofal', '2147483647', '', 21, 1),
(26, 50000, 'self', 'basannofal', '2023-09-07', 'xyz', '9900889900', '', 30, 2),
(33, 900, 'nofa', 'basannofal', '2023-09-09', 'sll', '', '', 14, 1),
(34, 900, 'nofal', 'basannofal', '2023-09-05', 'Self', '9023883909', 'this is note', 14, 1),
(35, 100, 'nofal', 'basannofal', '2023-09-12', 'Self', '', 'this is note book', 14, 1),
(36, 2500, 'MO.RIZWAN', 'admin', '2023-10-09', 'Self', '9974241074', '', 45, 1),
(37, 50000, 'Mo.rizwan', 'admin', '2023-10-09', 'Self', '', '', 46, 2),
(38, 50000, 'Mo.mohsin', 'admin', '2023-11-18', 'Mo.Mohsin', '', '', 48, 106),
(40, 10000, 'sdsa', 'admin', '2024-10-04', 'Self', '', '', 49, 1),
(41, 50000, 'ew', 'admin', '2024-10-04', 'Self', '', '', 49, 1),
(43, 25000, 'self', 'admin', '2025-01-28', 'xyz', '8799019880', 'this is note book', 51, 1),
(45, 500, 'mohammad', 'mohammad', '2025-02-07', 'Self', '8799019880', 'this is note book', 57, 1),
(48, 100, 'mohammad', 'admin', '2025-02-08', 'Self', '8799019880', 'this is note book', 57, 1),
(49, 26000, 'mohammad', 'mohammad', '2025-02-14', 'Self', '8799019880', 'this is note book', 15, 2),
(50, 81200, 'mohammad', 'admin', '2025-02-15', 'Self', '', '', 14, 1),
(51, 10000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(52, 10000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 2),
(53, 10000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 106),
(54, 10000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 2),
(55, 10000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(56, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 108),
(57, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 177),
(58, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 106),
(59, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 2),
(60, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(61, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(62, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 106),
(63, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(64, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 2),
(65, 5000, 'mohammad', 'mohammad', '2025-02-27', 'Self', '', '', 64, 1),
(66, 1000, 'aakib', 'admin', '2025-03-03', 'Self', '', '', 65, 2),
(67, 9000, 'aakib', 'admin', '2025-03-03', 'Self', '', '', 65, 1);

-- --------------------------------------------------------

--
-- Table structure for table `cf_member_master`
--

CREATE TABLE `cf_member_master` (
  `id` int(11) NOT NULL,
  `fname` tinytext NOT NULL,
  `mname` tinytext NOT NULL,
  `lname` tinytext NOT NULL,
  `nickname` tinytext DEFAULT NULL,
  `address` tinytext NOT NULL,
  `mobile_no` tinytext NOT NULL,
  `alt_mobile_no` int(11) NOT NULL,
  `email` tinytext NOT NULL,
  `aadhar_card` tinytext NOT NULL,
  `bank_ac` tinytext NOT NULL,
  `ifsc` tinytext NOT NULL,
  `add_by` varchar(30) NOT NULL,
  `date` date NOT NULL,
  `update_by` varchar(30) DEFAULT NULL,
  `update_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cf_member_master`
--

INSERT INTO `cf_member_master` (`id`, `fname`, `mname`, `lname`, `nickname`, `address`, `mobile_no`, `alt_mobile_no`, `email`, `aadhar_card`, `bank_ac`, `ifsc`, `add_by`, `date`, `update_by`, `update_date`) VALUES
(14, 'basann', 'nofall', 'farhann', 'basannofall', 'Rajosanaa', '1122334455', 2147483640, 'basannofal4@gmail.com', '214748364777', '21923849382828200', 'ifcs', 'basannofal', '2023-08-19', 'basannofal', '2023-08-26'),
(15, 'sunsara', 'husen', 'razak', 'husenahmad', 'Tenivada', '9002228883', 2147483647, 'basannofal4@gmail.com', '339393939533', '900928988', 'IFSC90278B', 'basannofal', '2023-08-23', NULL, NULL),
(17, 'basan', 'nofal', 'farhan', 'nofal', 'Rajpsoa', '9012989122', 902299899, 'basannofal4@gmail.com', '990088778899', '9999999999', 'bkid0059', 'basannofal', '2023-08-25', 'basannofal', '2023-08-30'),
(21, 'noman', 'arif', 'valuda', 'noman', 'Majadar', '9493949390', 902299899, 'basannofal4@gmail.com', '990088778899', '8889990008', 'bkid0059', 'basannofal', '2023-08-27', 'basannofal', '2023-08-27'),
(25, 'basan', 'nofal', 'farhannnn', 'basan', 'Rajosana', '9909090099', 902299899, 'basannofal4@gmail.com', '990088778899', '8889990008', 'bkid0059', 'basannofal', '2023-08-30', 'basannofal', '2023-08-30'),
(30, 'Akib', 'Abdul Bhai', 'Valuda', 'akibvaluda', '', '9104190049', 0, '', '', '', '', 'basannofal', '2023-09-07', NULL, NULL),
(31, 'mak', 'nojiya', 'ahb', 'kk', '', '9029283838', 0, '', '', '', '', 'basannofal', '2023-09-09', 'basannofal', '2023-09-09'),
(45, 'MOHSIN', 'MUSTUFA', 'NODOLIYA', 'MOHSIN MUSTUFA NODOLIYA', 'MAJADAR', '9974241074', 2147483647, 'M.M.NANDOLIYA@GMAIL.COM', '784202288670', '01760100017685', 'BARB0CHHAPI', 'admin', '2023-10-03', NULL, NULL),
(46, 'Aakib', 'Abdulbhai', 'Valuda', '', '', '9104190033', 0, '', '', '', '', 'admin', '2023-10-09', NULL, NULL),
(47, 'MOHAMMAD ', 'MUSTUFA', 'NODOLIYA', '', 'MAJADAR', '9601808516', 0, '', '', '', '', 'admin', '2023-10-10', NULL, NULL),
(48, 'Sahara', 'Education ', 'and welfare trust', 'Sahara Education and welfare trust', 'Majadar', '7698648215', 0, '', '', '', '', 'admin', '2023-11-18', NULL, NULL),
(49, 'Mujahid', 'Siddik', 'Bhoraniya', '', '', '7600383050', 0, '', '', '', '', 'admin', '2024-10-01', NULL, NULL),
(50, 'mohammad', 'mustakim', 'dhuka', 'mohammad', 'mahi', '8799019880', 2147483647, 'dhukamuhammad93@gmail.com', '', '73477854734', '87387', 'rizvan123', '2025-01-28', NULL, NULL),
(51, 'hafiz', 'hanif', 'dhuka', 'rampuri', 'MAHI', '6354082462', 2147483647, 'hafiz@gmail.com', '', '987439894', 'iuf98rkj8329y', 'rizvan123', '2025-01-28', NULL, NULL),
(56, 'aman', 'arif', 'dhuka', 'aman', 'mahi', '8799022341', 2147483647, '', '87946987568', '3894987', '87387', '', '0000-00-00', '', '0000-00-00'),
(57, 'Musab ', 'Mustakim', 'Dhuka', 'musab', 'mahi', '9313332446', 2147483647, 'dhukamuhammad93@gmail.com', '87946987568', '3894987', '87387', '', '0000-00-00', '', '0000-00-00'),
(64, 'sajid', 'shahid', 'dhuka', 'sajid', 'mahi', '9016043805', 2147483647, 'dhukasajid@gmail.com', '', '', '', '', '0000-00-00', '', '0000-00-00'),
(65, 'Aakib', 'A', 'Valuda', 'aakib', '', '9104190040', 0, '', '', '', '', '', '0000-00-00', '', '0000-00-00');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cf_auth_info`
--
ALTER TABLE `cf_auth_info`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cf_borrow_payment`
--
ALTER TABLE `cf_borrow_payment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `m_id` (`m_id`),
  ADD KEY `bail_m_id` (`bail_m_id`);

--
-- Indexes for table `cf_category`
--
ALTER TABLE `cf_category`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cf_deposit_borrowed_payment`
--
ALTER TABLE `cf_deposit_borrowed_payment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `m_id` (`m_id`);

--
-- Indexes for table `cf_main_payment`
--
ALTER TABLE `cf_main_payment`
  ADD PRIMARY KEY (`id`),
  ADD KEY `m_id` (`m_id`),
  ADD KEY `c_id` (`c_id`);

--
-- Indexes for table `cf_main_payment_return`
--
ALTER TABLE `cf_main_payment_return`
  ADD PRIMARY KEY (`id`),
  ADD KEY `m_id` (`m_id`),
  ADD KEY `c_id` (`c_id`);

--
-- Indexes for table `cf_member_master`
--
ALTER TABLE `cf_member_master`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `mobile_no` (`mobile_no`) USING HASH;

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `cf_auth_info`
--
ALTER TABLE `cf_auth_info`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `cf_borrow_payment`
--
ALTER TABLE `cf_borrow_payment`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=112;

--
-- AUTO_INCREMENT for table `cf_category`
--
ALTER TABLE `cf_category`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=194;

--
-- AUTO_INCREMENT for table `cf_deposit_borrowed_payment`
--
ALTER TABLE `cf_deposit_borrowed_payment`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=127;

--
-- AUTO_INCREMENT for table `cf_main_payment`
--
ALTER TABLE `cf_main_payment`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- AUTO_INCREMENT for table `cf_main_payment_return`
--
ALTER TABLE `cf_main_payment_return`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `cf_member_master`
--
ALTER TABLE `cf_member_master`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=67;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `cf_borrow_payment`
--
ALTER TABLE `cf_borrow_payment`
  ADD CONSTRAINT `cf_borrow_payment_ibfk_1` FOREIGN KEY (`m_id`) REFERENCES `cf_member_master` (`id`),
  ADD CONSTRAINT `cf_borrow_payment_ibfk_2` FOREIGN KEY (`bail_m_id`) REFERENCES `cf_member_master` (`id`);

--
-- Constraints for table `cf_deposit_borrowed_payment`
--
ALTER TABLE `cf_deposit_borrowed_payment`
  ADD CONSTRAINT `cf_deposit_borrowed_payment_ibfk_1` FOREIGN KEY (`m_id`) REFERENCES `cf_member_master` (`id`);

--
-- Constraints for table `cf_main_payment`
--
ALTER TABLE `cf_main_payment`
  ADD CONSTRAINT `cf_main_payment_ibfk_1` FOREIGN KEY (`c_id`) REFERENCES `cf_category` (`id`),
  ADD CONSTRAINT `cf_main_payment_ibfk_2` FOREIGN KEY (`m_id`) REFERENCES `cf_member_master` (`id`);

--
-- Constraints for table `cf_main_payment_return`
--
ALTER TABLE `cf_main_payment_return`
  ADD CONSTRAINT `cf_main_payment_return_ibfk_1` FOREIGN KEY (`c_id`) REFERENCES `cf_category` (`id`),
  ADD CONSTRAINT `cf_main_payment_return_ibfk_2` FOREIGN KEY (`m_id`) REFERENCES `cf_member_master` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
