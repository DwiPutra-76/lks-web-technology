-- MySQL dump 10.13  Distrib 8.4.13, for Linux (x86_64)
--
-- Host: localhost    Database: kopdes_recruitment
-- ------------------------------------------------------
-- Server version	8.4.13

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+07:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `cache`
--

DROP TABLE IF EXISTS `cache`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache`
--

LOCK TABLES `cache` WRITE;
/*!40000 ALTER TABLE `cache` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `cache_locks`
--

DROP TABLE IF EXISTS `cache_locks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cache_locks` (
  `key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expiration` bigint NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `cache_locks`
--

LOCK TABLES `cache_locks` WRITE;
/*!40000 ALTER TABLE `cache_locks` DISABLE KEYS */;
/*!40000 ALTER TABLE `cache_locks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `failed_jobs`
--

DROP TABLE IF EXISTS `failed_jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `failed_jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `uuid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `connection` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `exception` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`),
  KEY `failed_jobs_connection_queue_failed_at_index` (`connection`,`queue`,`failed_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `failed_jobs`
--

LOCK TABLES `failed_jobs` WRITE;
/*!40000 ALTER TABLE `failed_jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `failed_jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `integrity_reports`
--

DROP TABLE IF EXISTS `integrity_reports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `integrity_reports` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `vacancy_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned NOT NULL,
  `report_reference` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `issue_type` enum('FICTIVE_COOPERATIVE','SUBSIDY_MISUSE','NEPOTISM_RECRUITMENT','FUND_TRANSPARENCY') COLLATE utf8mb4_unicode_ci NOT NULL,
  `chronology` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('UNDER_INVESTIGATION','RESOLVED','DISMISSED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'UNDER_INVESTIGATION',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `integrity_reports_reference_unique` (`report_reference`),
  KEY `integrity_reports_vacancy_id_foreign` (`vacancy_id`),
  KEY `integrity_reports_user_id_foreign` (`user_id`),
  CONSTRAINT `integrity_reports_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `integrity_reports_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `integrity_reports`
--

LOCK TABLES `integrity_reports` WRITE;
/*!40000 ALTER TABLE `integrity_reports` DISABLE KEYS */;
INSERT INTO `integrity_reports` VALUES (5,3,4,'RPT-260721-0005','NEPOTISM_RECRUITMENT','Mohon audit keterbukaan seleksi pegawai gerai agar memprioritaskan pendaftar terverifikasi sistem.','UNDER_INVESTIGATION','2026-07-21 11:30:00','2026-07-21 11:30:00');
/*!40000 ALTER TABLE `integrity_reports` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_application_positions`
--

DROP TABLE IF EXISTS `job_application_positions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_application_positions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `application_id` bigint unsigned NOT NULL,
  `position_id` bigint unsigned NOT NULL,
  `status` enum('PENDING','ACCEPTED','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `job_application_positions_application_id_foreign` (`application_id`),
  KEY `job_application_positions_position_id_foreign` (`position_id`),
  CONSTRAINT `job_application_positions_application_id_foreign` FOREIGN KEY (`application_id`) REFERENCES `job_applications` (`id`) ON DELETE CASCADE,
  CONSTRAINT `job_application_positions_position_id_foreign` FOREIGN KEY (`position_id`) REFERENCES `vacancy_positions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_application_positions`
--

LOCK TABLES `job_application_positions` WRITE;
/*!40000 ALTER TABLE `job_application_positions` DISABLE KEYS */;
INSERT INTO `job_application_positions` VALUES (1,14,1,'PENDING','2026-07-21 10:59:10','2026-07-21 10:59:10');
/*!40000 ALTER TABLE `job_application_positions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_applications`
--

DROP TABLE IF EXISTS `job_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_applications` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `vacancy_id` bigint unsigned NOT NULL,
  `application_reference` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `application_status` enum('PENDING','ACCEPTED','REJECTED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `job_applications_user_id_unique` (`user_id`),
  UNIQUE KEY `job_applications_reference_unique` (`application_reference`),
  KEY `job_applications_vacancy_id_foreign` (`vacancy_id`),
  CONSTRAINT `job_applications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `job_applications_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_applications`
--

LOCK TABLES `job_applications` WRITE;
/*!40000 ALTER TABLE `job_applications` DISABLE KEYS */;
INSERT INTO `job_applications` VALUES (14,2,1,'APP-260721-0014','Siap ditempatkan penuh waktu di unit Kopdes Singosari','PENDING','2026-07-21 10:59:10','2026-07-21 10:59:10');
/*!40000 ALTER TABLE `job_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_batches`
--

DROP TABLE IF EXISTS `job_batches`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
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
  `finished_at` int DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_batches`
--

LOCK TABLES `job_batches` WRITE;
/*!40000 ALTER TABLE `job_batches` DISABLE KEYS */;
/*!40000 ALTER TABLE `job_batches` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_categories`
--

DROP TABLE IF EXISTS `job_categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_categories` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `job_category` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_categories`
--

LOCK TABLES `job_categories` WRITE;
/*!40000 ALTER TABLE `job_categories` DISABLE KEYS */;
INSERT INTO `job_categories` VALUES (1,'Administrasi & Keuangan Kopdes','2026-07-20 08:00:00','2026-07-20 08:00:00'),(2,'Logistik Pangan & Gudang Pupuk','2026-07-20 08:00:00','2026-07-20 08:00:00'),(3,'Operasional Gerai Sembako & UMKM','2026-07-20 08:00:00','2026-07-20 08:00:00'),(4,'Mekanik & Alat Mesin Pertanian','2026-07-20 08:00:00','2026-07-20 08:00:00');
/*!40000 ALTER TABLE `job_categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `job_vacancies`
--

DROP TABLE IF EXISTS `job_vacancies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `job_vacancies` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `job_category_id` bigint unsigned NOT NULL,
  `regional_id` bigint unsigned NOT NULL,
  `kopdes_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `job_vacancies_job_category_id_foreign` (`job_category_id`),
  KEY `job_vacancies_regional_id_foreign` (`regional_id`),
  CONSTRAINT `job_vacancies_job_category_id_foreign` FOREIGN KEY (`job_category_id`) REFERENCES `job_categories` (`id`) ON DELETE CASCADE,
  CONSTRAINT `job_vacancies_regional_id_foreign` FOREIGN KEY (`regional_id`) REFERENCES `regionals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `job_vacancies`
--

LOCK TABLES `job_vacancies` WRITE;
/*!40000 ALTER TABLE `job_vacancies` DISABLE KEYS */;
INSERT INTO `job_vacancies` VALUES (1,1,1,'Kopdes Merah Putih Singosari','Jl. Raya Koperasi No. 12, Singosari, Kab. Malang','Unit koperasi desa pengelola gerai sembako, simpan pinjam, dan sarana produksi pertanian','2026-07-20 09:00:00','2026-07-20 09:00:00'),(2,2,2,'Kopdes Tani Makmur Lawang','Jl. Thamrin No. 45, Lawang, Kab. Malang','Pusat distribusi pupuk bersubsidi, gabah kering, dan logistik pangan desa','2026-07-20 09:15:00','2026-07-20 09:15:00'),(3,3,3,'Kopdes Sejahtera Sokaraja','Jl. Suparjo Rustam No. 10, Sokaraja, Kab. Banyumas','Pengelolaan gerai sembako murah dan pemasaran produk olahan UMKM lokal','2026-07-20 09:30:00','2026-07-20 09:30:00'),(4,4,4,'Kopdes Karya Mandiri Soreang','Jl. Raya Soreang-Banjaran No. 88, Kab. Bandung','Unit bengkel alsintan, traktor desa, dan pengolahan pascapanen hortikultura','2026-07-20 09:45:00','2026-07-20 09:45:00');
/*!40000 ALTER TABLE `job_vacancies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jobs`
--

DROP TABLE IF EXISTS `jobs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `jobs` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `queue` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempts` smallint unsigned NOT NULL,
  `reserved_at` int unsigned DEFAULT NULL,
  `available_at` int unsigned NOT NULL,
  `created_at` int unsigned NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jobs`
--

LOCK TABLES `jobs` WRITE;
/*!40000 ALTER TABLE `jobs` DISABLE KEYS */;
/*!40000 ALTER TABLE `jobs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kopdes_audits`
--

DROP TABLE IF EXISTS `kopdes_audits`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kopdes_audits` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `vacancy_id` bigint unsigned NOT NULL,
  `legality_status` enum('VERIFIED_ACTIVE','UNDER_INVESTIGATION','SUSPENDED_FICTIVE') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'VERIFIED_ACTIVE',
  `village_capital_realization` bigint unsigned NOT NULL DEFAULT '0',
  `real_employment_count` int unsigned NOT NULL DEFAULT '0',
  `auditor_notes` text COLLATE utf8mb4_unicode_ci,
  `last_audited_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `kopdes_audits_vacancy_id_unique` (`vacancy_id`),
  CONSTRAINT `kopdes_audits_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kopdes_audits`
--

LOCK TABLES `kopdes_audits` WRITE;
/*!40000 ALTER TABLE `kopdes_audits` DISABLE KEYS */;
INSERT INTO `kopdes_audits` VALUES (1,1,'VERIFIED_ACTIVE',500000000,14,'Unit operasional aktif, pembukuan modal penyertaan desa tervalidasi Inspektorat & Dinas Koperasi.','2026-07-20 09:00:00','2026-07-20 09:00:00','2026-07-20 09:00:00'),(2,2,'VERIFIED_ACTIVE',450000000,5,'Gudang pupuk dan pangan beroperasi aktif sesuai laporan pertanggungjawaban.','2026-07-20 09:30:00','2026-07-20 09:30:00','2026-07-20 09:30:00'),(3,3,'UNDER_INVESTIGATION',300000000,4,'Dalam verifikasi lapangan terkait laporan warga mengenai transparansi rekrutmen kasir.','2026-07-21 08:00:00','2026-07-20 10:00:00','2026-07-21 08:00:00'),(4,4,'VERIFIED_ACTIVE',600000000,3,'Bengkel alsintan aktif melayani kelompok tani sekitar.','2026-07-20 10:30:00','2026-07-20 10:30:00','2026-07-20 10:30:00');
/*!40000 ALTER TABLE `kopdes_audits` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `kopdes_feedbacks`
--

DROP TABLE IF EXISTS `kopdes_feedbacks`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kopdes_feedbacks` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `vacancy_id` bigint unsigned NOT NULL,
  `user_id` bigint unsigned NOT NULL,
  `rating` tinyint unsigned NOT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_anonymous` tinyint(1) NOT NULL DEFAULT '0',
  `admin_response` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `kopdes_feedbacks_vacancy_id_foreign` (`vacancy_id`),
  KEY `kopdes_feedbacks_user_id_foreign` (`user_id`),
  CONSTRAINT `kopdes_feedbacks_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `kopdes_feedbacks_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kopdes_feedbacks`
--

LOCK TABLES `kopdes_feedbacks` WRITE;
/*!40000 ALTER TABLE `kopdes_feedbacks` DISABLE KEYS */;
INSERT INTO `kopdes_feedbacks` VALUES (1,1,5,5,'Pelayanan koperasi transparan dan membuka lowongan kerja nyata bagi pemuda desa.',0,'Terima kasih atas dukungan warga Desa Singosari.','2026-07-21 11:15:00','2026-07-21 11:15:00'),(2,1,2,5,'Proses seleksi terbuka tanpa pungutan biaya apapun.',0,NULL,'2026-07-21 11:20:00','2026-07-21 11:20:00'),(3,2,3,4,'Distribusi pupuk berjalan lancar, perlu penambahan jam operasional gudang.',0,NULL,'2026-07-21 11:25:00','2026-07-21 11:25:00');
/*!40000 ALTER TABLE `kopdes_feedbacks` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `migrations`
--

DROP TABLE IF EXISTS `migrations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `migrations` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `migration` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `batch` int NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `migrations`
--

LOCK TABLES `migrations` WRITE;
/*!40000 ALTER TABLE `migrations` DISABLE KEYS */;
INSERT INTO `migrations` VALUES (1,'0001_01_01_000000_create_users_table',1),(2,'0001_01_01_000001_create_cache_table',1),(3,'0001_01_01_000002_create_jobs_table',1),(4,'2026_11_24_163335_create_personal_access_tokens_table',1);
/*!40000 ALTER TABLE `migrations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `password_reset_tokens`
--

DROP TABLE IF EXISTS `password_reset_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `password_reset_tokens`
--

LOCK TABLES `password_reset_tokens` WRITE;
/*!40000 ALTER TABLE `password_reset_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `password_reset_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `personal_access_tokens`
--

DROP TABLE IF EXISTS `personal_access_tokens`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `personal_access_tokens` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `tokenable_type` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokenable_id` bigint unsigned NOT NULL,
  `name` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `token` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `abilities` text COLLATE utf8mb4_unicode_ci,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `personal_access_tokens`
--

LOCK TABLES `personal_access_tokens` WRITE;
/*!40000 ALTER TABLE `personal_access_tokens` DISABLE KEYS */;
/*!40000 ALTER TABLE `personal_access_tokens` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `regionals`
--

DROP TABLE IF EXISTS `regionals`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `regionals` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `province` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `district` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `village` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `regionals`
--

LOCK TABLES `regionals` WRITE;
/*!40000 ALTER TABLE `regionals` DISABLE KEYS */;
INSERT INTO `regionals` VALUES (1,'Jawa Timur','Kabupaten Malang','Desa Singosari','2026-07-20 08:00:00','2026-07-20 08:00:00'),(2,'Jawa Timur','Kabupaten Malang','Desa Lawang','2026-07-20 08:00:00','2026-07-20 08:00:00'),(3,'Jawa Tengah','Kabupaten Banyumas','Desa Sokaraja','2026-07-20 08:00:00','2026-07-20 08:00:00'),(4,'Jawa Barat','Kabupaten Bandung','Desa Soreang','2026-07-20 08:00:00','2026-07-20 08:00:00'),(5,'Sulawesi Selatan','Kabupaten Gowa','Desa Sungguminasa','2026-07-20 08:00:00','2026-07-20 08:00:00');
/*!40000 ALTER TABLE `regionals` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `id` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` bigint unsigned DEFAULT NULL,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `payload` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `last_activity` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `id_card_number` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `born_date` date NOT NULL,
  `gender` enum('male','female') COLLATE utf8mb4_unicode_ci NOT NULL,
  `address` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `regional_id` bigint unsigned NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT '0',
  `role` enum('citizen','validator','admin') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'citizen',
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_id_card_number_unique` (`id_card_number`),
  KEY `users_regional_id_foreign` (`regional_id`),
  CONSTRAINT `users_regional_id_foreign` FOREIGN KEY (`regional_id`) REFERENCES `regionals` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'3507240101850001','Usman M.Ti (Verifikator Dinas Koperasi)','1985-01-01','male','Kantor Dinas Koperasi Kab. Malang',1,1,'validator','$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-07-20 08:00:00','2026-07-20 08:00:00'),(2,'3507242210740002','Siti Aminah','1995-10-22','female','Jl. Raya Koperasi No. 12, Singosari',1,0,'citizen','$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-07-21 10:53:09','2026-07-21 10:53:09'),(3,'3507241508960003','Budi Santoso','1996-08-15','male','Jl. Stasiun Lawang No. 8, Kab. Malang',2,0,'citizen','$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-07-21 10:53:09','2026-07-21 10:53:09'),(4,'3302190403990004','Rina Kartika','1999-03-04','female','Jl. Jenderal Sudirman No. 21, Sokaraja',3,0,'citizen','$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-07-21 10:53:09','2026-07-21 10:53:09'),(5,'3507241205980001','Doni Rianto','1998-05-12','male','Jl. Raya Singosari No. 45, Malang',1,0,'citizen','$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',NULL,'2026-07-21 10:53:14','2026-07-21 10:53:14');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `vacancy_positions`
--

DROP TABLE IF EXISTS `vacancy_positions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `vacancy_positions` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `vacancy_id` bigint unsigned NOT NULL,
  `position` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `capacity` int NOT NULL,
  `remaining_quota` int NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `vacancy_positions_vacancy_id_foreign` (`vacancy_id`),
  CONSTRAINT `vacancy_positions_vacancy_id_foreign` FOREIGN KEY (`vacancy_id`) REFERENCES `job_vacancies` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `vacancy_positions`
--

LOCK TABLES `vacancy_positions` WRITE;
/*!40000 ALTER TABLE `vacancy_positions` DISABLE KEYS */;
INSERT INTO `vacancy_positions` VALUES (1,1,'Bendahara & Admin Keuangan',3,2,'2026-07-20 09:00:00','2026-07-21 10:59:10'),(2,1,'Operator Gudang Pupuk & Pangan',5,3,'2026-07-20 09:00:00','2026-07-20 09:00:00'),(3,1,'Kasir Gerai Sembako & UMKM',4,4,'2026-07-20 09:00:00','2026-07-20 09:00:00'),(4,1,'Teknisi Alat Mesin Pertanian',2,2,'2026-07-20 09:00:00','2026-07-20 09:00:00'),(5,2,'Kepala Gudang Logistik Pangan',2,2,'2026-07-20 09:15:00','2026-07-20 09:15:00'),(6,2,'Admin Distribusi Pupuk Subsidi',3,3,'2026-07-20 09:15:00','2026-07-20 09:15:00'),(7,3,'Kasir & Pramuniaga Gerai Desa',4,4,'2026-07-20 09:30:00','2026-07-20 09:30:00'),(8,4,'Mekanik Traktor & Mesin Panen',3,3,'2026-07-20 09:45:00','2026-07-20 09:45:00');
/*!40000 ALTER TABLE `vacancy_positions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `validations`
--

DROP TABLE IF EXISTS `validations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `validations` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` bigint unsigned NOT NULL,
  `job_category_id` bigint unsigned NOT NULL,
  `validator_id` bigint unsigned DEFAULT NULL,
  `work_experience` text COLLATE utf8mb4_unicode_ci,
  `job_position` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `reason_accepted` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('PENDING','ACCEPTED','DECLINED') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `validator_notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `validations_user_id_unique` (`user_id`),
  KEY `validations_job_category_id_foreign` (`job_category_id`),
  KEY `validations_validator_id_foreign` (`validator_id`),
  CONSTRAINT `validations_job_category_id_foreign` FOREIGN KEY (`job_category_id`) REFERENCES `job_categories` (`id`) ON DELETE CASCADE,
  CONSTRAINT `validations_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `validations_validator_id_foreign` FOREIGN KEY (`validator_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `validations`
--

LOCK TABLES `validations` WRITE;
/*!40000 ALTER TABLE `validations` DISABLE KEYS */;
INSERT INTO `validations` VALUES (1,2,1,1,'3 tahun mengelola pembukuan kelompok tani desa','Bendahara & Admin Keuangan','Memiliki sertifikat akuntansi dasar dan berdomisili di wilayah Kopdes','ACCEPTED','Dokumen pengalaman kerja dan domisili terverifikasi petugas Dinas Koperasi','2026-07-21 10:55:00','2026-07-21 10:56:00'),(2,3,2,1,'2 tahun operator distribusi pupuk bersubsidi','Operator Gudang Pupuk & Pangan','Memahami pencatatan stok keluar masuk gudang desa','ACCEPTED','Terverifikasi sesuai domisili Kecamatan Lawang','2026-07-21 10:55:00','2026-07-21 10:56:00'),(3,4,3,NULL,'1 tahun kasir toko kelontong desa','Kasir Gerai Sembako & UMKM','Terbiasa menggunakan aplikasi kasir digital','PENDING',NULL,'2026-07-21 10:57:00','2026-07-21 10:57:00');
/*!40000 ALTER TABLE `validations` ENABLE KEYS */;
UNLOCK TABLES;

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed
