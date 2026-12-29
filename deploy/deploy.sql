
/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `about_points`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `about_points` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'team',
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `about_points` DISABLE KEYS */;
INSERT INTO `about_points` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (9,'Skilled Professionals','team',1,1);
INSERT INTO `about_points` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (10,'Safety Focused','shield',2,1);
INSERT INTO `about_points` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (11,'Operational Excellence','worker',3,1);
INSERT INTO `about_points` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (12,'Committed Partnership','handshake',4,1);
/*!40000 ALTER TABLE `about_points` ENABLE KEYS */;
DROP TABLE IF EXISTS `about_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `about_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(600) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `badge_text` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_points` tinyint(1) NOT NULL DEFAULT '1',
  `show_button` tinyint(1) NOT NULL DEFAULT '0',
  `show_badge` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `about_settings` DISABLE KEYS */;
INSERT INTO `about_settings` (`id`, `label`, `title`, `highlight`, `description`, `image`, `button_label`, `button_link`, `badge_text`, `show_section`, `show_points`, `show_button`, `show_badge`) VALUES (1,'Who We Are','Reliable Expertise','for Every Project.','DEMURON is a UAE-based construction, contracting and technical services company supporting commercial and residential developments with skilled technical manpower, civil works, maintenance and interior fit-out execution.','media/home/who-we-are.webp','Discover DEMURON','/about-us','Building\nA Better\nTomorrow',1,1,1,1);
/*!40000 ALTER TABLE `about_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `username` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `role` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Super Admin',
  `time_format` char(2) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '12',
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `mobile` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` enum('active','inactive') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'active',
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admins_username` (`username`),
  UNIQUE KEY `uq_admins_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` (`id`, `username`, `email`, `password_hash`, `created_at`, `role`, `time_format`, `full_name`, `mobile`, `status`, `updated_at`) VALUES (1,'admin','info@demuron.com','$2y$10$5VsqIFFkO9SP3P8j9HrqFOQB1S.cRroSxKtXjTnt4S7f4o7cCLAMG','2026-12-28 14:54:30','Super Admin','24','Admin',NULL,'active','2026-12-28 15:31:59');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
DROP TABLE IF EXISTS `advantage_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `advantage_cards` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'team',
  `color` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'navy',
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `advantage_cards` DISABLE KEYS */;
INSERT INTO `advantage_cards` (`id`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`) VALUES (9,'Skilled Professionals','A team of experienced and certified experts.','team','navy',1,1);
INSERT INTO `advantage_cards` (`id`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`) VALUES (10,'Quality Workmanship','Uncompromising quality in every project.','shield','sky',2,1);
INSERT INTO `advantage_cards` (`id`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`) VALUES (11,'Reliable Maintenance','Long-term support and dependable service.','handshake','navy',3,1);
INSERT INTO `advantage_cards` (`id`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`) VALUES (12,'Complete Solutions','End-to-end construction and technical solutions.','puzzle','sky',4,1);
/*!40000 ALTER TABLE `advantage_cards` ENABLE KEYS */;
DROP TABLE IF EXISTS `advantage_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `advantage_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `button_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  `show_button` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `advantage_settings` DISABLE KEYS */;
INSERT INTO `advantage_settings` (`id`, `label`, `title`, `highlight`, `description`, `image`, `button_label`, `button_link`, `show_section`, `show_cards`, `show_button`) VALUES (1,'The Demuron Advantage','Committed to Quality.','Focused on Results.','Delivering excellence through skilled manpower, innovative solutions and unwavering commitment.','media/home/advantage.webp','Explore Our Strengths','/about-us',1,1,1);
/*!40000 ALTER TABLE `advantage_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `brand_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brand_settings` (
  `id` tinyint unsigned NOT NULL,
  `website_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slogan` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `header_logo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `footer_logo` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `favicon` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `credit_enabled` tinyint(1) NOT NULL DEFAULT '0',
  `credit_company` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `credit_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `brand_settings` DISABLE KEYS */;
INSERT INTO `brand_settings` (`id`, `website_name`, `slogan`, `header_logo`, `footer_logo`, `favicon`, `credit_enabled`, `credit_company`, `credit_link`) VALUES (1,'Demuron','Construction | Maintenance | Interior Fit-Out',NULL,NULL,NULL,1,'Vetri IT Systems','https://vetriitsystems.com/');
/*!40000 ALTER TABLE `brand_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `client_logos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `client_logos` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=34 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `client_logos` DISABLE KEYS */;
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (23,'Al Ain Mall','media/home/client-alain.webp',1,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (24,'Bawabat Al Sharq Mall','media/home/client-bawabat.webp',2,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (25,'Al Fattan','media/home/client-alfattan.webp',3,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (26,'Sobha Realty','media/home/client-sobha.webp',4,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (27,'Big Mart','media/home/client-bigmart.webp',5,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (28,'CSCEC','media/home/client-cscec.webp',6,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (29,'BNS Contracting LLC','media/home/client-bns.webp',7,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (30,'RAQ','media/home/client-raq.webp',8,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (31,'Airolink','media/home/client-airolink.webp',9,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (32,'Zaya Nurai Island','media/home/client-zaya.webp',10,1);
INSERT INTO `client_logos` (`id`, `title`, `image`, `sort_order`, `visible`) VALUES (33,'EFS Facilities Services','media/home/client-efs.webp',11,1);
/*!40000 ALTER TABLE `client_logos` ENABLE KEYS */;
DROP TABLE IF EXISTS `client_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `client_settings` (
  `id` tinyint unsigned NOT NULL,
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `client_settings` DISABLE KEYS */;
INSERT INTO `client_settings` (`id`, `title`, `highlight`, `description`, `show_section`, `show_cards`) VALUES (1,'Trusted by Our','Clients','We value the relationships we have built with clients and organisations across diverse construction, maintenance and interior fit-out projects.',1,1);
/*!40000 ALTER TABLE `client_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `cta_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cta_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button2_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button2_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  `show_button` tinyint(1) NOT NULL DEFAULT '1',
  `show_button2` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `cta_settings` DISABLE KEYS */;
INSERT INTO `cta_settings` (`id`, `label`, `title`, `highlight`, `description`, `button_label`, `button_link`, `button2_label`, `button2_link`, `image`, `show_section`, `show_cards`, `show_button`, `show_button2`) VALUES (1,'Let\'s Build Together','Your Trusted Partner for','Quality Construction','Partner with DEMURON for reliable, innovative and cost-effective construction solutions.','Get a Free Consultation','/contact-us','Explore Our Services','/services','media/home/cta.webp',1,1,1,1);
/*!40000 ALTER TABLE `cta_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `cta_stats`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `cta_stats` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` varchar(12) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'handshake',
  `color` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'navy',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `cta_stats` DISABLE KEYS */;
INSERT INTO `cta_stats` (`id`, `title`, `value`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (9,'Projects Delivered','500+','handshake','navy',NULL,1,1);
INSERT INTO `cta_stats` (`id`, `title`, `value`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (10,'Years of Experience','20+','building','navy',NULL,2,1);
INSERT INTO `cta_stats` (`id`, `title`, `value`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (11,'Skilled Professionals','100+','team','sky',NULL,3,1);
INSERT INTO `cta_stats` (`id`, `title`, `value`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (12,'Commitment to Quality','100%','shield','navy',NULL,4,1);
/*!40000 ALTER TABLE `cta_stats` ENABLE KEYS */;
DROP TABLE IF EXISTS `expertise_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `expertise_cards` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gear',
  `color` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'sky',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `expertise_cards` DISABLE KEYS */;
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (13,'HVAC Technicians','snowflake','sky','media/home/trade-hvac.webp',1,1);
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (14,'Plumbers','wrench','orange','media/home/trade-plumber.webp',2,1);
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (15,'Senior Electricians','bolt','navy','media/home/trade-electrician.webp',3,1);
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (16,'Masons','brick','orange','media/home/trade-mason.webp',4,1);
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (17,'Furniture Carpenters','hammer','navy','media/home/trade-carpenter.webp',5,1);
INSERT INTO `expertise_cards` (`id`, `title`, `icon`, `color`, `image`, `sort_order`, `visible`) VALUES (18,'Chiller Technicians','fan','sky','media/home/trade-chiller.webp',6,1);
/*!40000 ALTER TABLE `expertise_cards` ENABLE KEYS */;
DROP TABLE IF EXISTS `expertise_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `expertise_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_photo` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `expertise_settings` DISABLE KEYS */;
INSERT INTO `expertise_settings` (`id`, `label`, `title`, `highlight`, `description`, `image`, `show_section`, `show_photo`, `show_cards`) VALUES (1,'Our Technical Expertise','Skilled People.','Reliable Technical Support.','We provide skilled technical professionals to support the day-to-day operational and maintenance requirements of malls and commercial facilities.','media/home/expertise.webp',1,1,1);
/*!40000 ALTER TABLE `expertise_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `floating_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `floating_settings` (
  `id` tinyint unsigned NOT NULL,
  `show_whatsapp` tinyint(1) NOT NULL DEFAULT '1',
  `whatsapp_number` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `whatsapp_message` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_call` tinyint(1) NOT NULL DEFAULT '1',
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_email` tinyint(1) NOT NULL DEFAULT '1',
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email_subject` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email_body` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `floating_settings` DISABLE KEYS */;
INSERT INTO `floating_settings` (`id`, `show_whatsapp`, `whatsapp_number`, `whatsapp_message`, `show_call`, `phone`, `show_email`, `email`, `email_subject`, `email_body`) VALUES (1,1,'971553701414','Hello Demuron, I would like to know more about your services.',1,'055-3701414',1,'info@demuron.com','Enquiry from website','Hello Demuron, I would like to know more about your services.');
/*!40000 ALTER TABLE `floating_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `footer_services`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `footer_services` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `label` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `footer_services` DISABLE KEYS */;
INSERT INTO `footer_services` (`id`, `label`, `sort_order`, `visible`) VALUES (13,'Civil Construction & Contracting',1,1);
INSERT INTO `footer_services` (`id`, `label`, `sort_order`, `visible`) VALUES (14,'Annual Maintenance Contracts (AMC)',2,1);
INSERT INTO `footer_services` (`id`, `label`, `sort_order`, `visible`) VALUES (15,'Interior Fit-Out & Turnkey Solutions',3,1);
/*!40000 ALTER TABLE `footer_services` ENABLE KEYS */;
DROP TABLE IF EXISTS `footer_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `footer_settings` (
  `id` tinyint unsigned NOT NULL,
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `links_heading` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `services_heading` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `contact_heading` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `address_main` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `address_area` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `address_details` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `phone_note` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email_subject` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `email_body` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_about` tinyint(1) NOT NULL DEFAULT '1',
  `show_links` tinyint(1) NOT NULL DEFAULT '1',
  `show_services` tinyint(1) NOT NULL DEFAULT '1',
  `show_contact` tinyint(1) NOT NULL DEFAULT '1',
  `show_social` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `footer_settings` DISABLE KEYS */;
INSERT INTO `footer_settings` (`id`, `description`, `links_heading`, `services_heading`, `contact_heading`, `address_main`, `address_area`, `address_details`, `phone`, `phone_note`, `email`, `email_subject`, `email_body`, `show_about`, `show_links`, `show_services`, `show_contact`, `show_social`) VALUES (1,'DEMURON is a UAE-based construction and contracting company focused on delivering construction, maintenance and interior solutions.','Quick Links','Our Services','Get in Touch','Office R11-12, Wavez Residence (Retail-11)','Wadi Al Safa 2, Dubai, UAE','Plot No: 1480-0 · DM No: 643-2613\nMakani: 35997 77487 · DEWA: 643086838','055-3701414','Mobile','info@demuron.com','Enquiry from website','Hello Demuron, I would like to know more about your services.',1,1,1,1,1);
/*!40000 ALTER TABLE `footer_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `header_menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `header_menu` (
  `page_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` tinyint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`page_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `header_menu` DISABLE KEYS */;
INSERT INTO `header_menu` (`page_key`, `label`, `sort_order`, `visible`) VALUES ('about-us','About Us',2,1);
INSERT INTO `header_menu` (`page_key`, `label`, `sort_order`, `visible`) VALUES ('contact-us','Contact Us',5,1);
INSERT INTO `header_menu` (`page_key`, `label`, `sort_order`, `visible`) VALUES ('home','Home',1,1);
INSERT INTO `header_menu` (`page_key`, `label`, `sort_order`, `visible`) VALUES ('projects','Projects',4,1);
INSERT INTO `header_menu` (`page_key`, `label`, `sort_order`, `visible`) VALUES ('services','Services',3,1);
/*!40000 ALTER TABLE `header_menu` ENABLE KEYS */;
DROP TABLE IF EXISTS `header_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `header_settings` (
  `id` tinyint unsigned NOT NULL,
  `cta_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `cta_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `cta_visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `header_settings` DISABLE KEYS */;
INSERT INTO `header_settings` (`id`, `cta_label`, `cta_link`, `cta_visible`) VALUES (1,'Get a Quote','/contact-us#enquiry-form',1);
/*!40000 ALTER TABLE `header_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `hero_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hero_settings` (
  `id` tinyint unsigned NOT NULL,
  `title_one` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight_one` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title_two` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight_two` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `corner_text` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_one_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_one_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_two_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_two_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_hero` tinyint(1) NOT NULL DEFAULT '1',
  `show_button_one` tinyint(1) NOT NULL DEFAULT '1',
  `show_button_two` tinyint(1) NOT NULL DEFAULT '1',
  `show_corner` tinyint(1) NOT NULL DEFAULT '1',
  `show_strip` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `hero_settings` DISABLE KEYS */;
INSERT INTO `hero_settings` (`id`, `title_one`, `highlight_one`, `title_two`, `highlight_two`, `description`, `image`, `corner_text`, `button_one_label`, `button_one_link`, `button_two_label`, `button_two_link`, `show_hero`, `show_button_one`, `show_button_two`, `show_corner`, `show_strip`) VALUES (1,'Building','Excellence.','Powering','Possibilities.','Delivering professional technical manpower, construction, maintenance and interior fit-out solutions for commercial and residential developments.','media/home/hero-building.webp','Built on\nquality.\nDriven by\ncommitment.','Explore Our Services','/services','Discuss Your Project','/contact-us#enquiry-form',1,1,1,1,1);
/*!40000 ALTER TABLE `hero_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `hero_strip`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `hero_strip` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gear',
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `hero_strip` DISABLE KEYS */;
INSERT INTO `hero_strip` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (9,'Technical Expertise','gear',1,1);
INSERT INTO `hero_strip` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (10,'Construction','worker',2,1);
INSERT INTO `hero_strip` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (11,'Maintenance','wrench',3,1);
INSERT INTO `hero_strip` (`id`, `label`, `icon`, `sort_order`, `visible`) VALUES (12,'Interior Solutions','building',4,1);
/*!40000 ALTER TABLE `hero_strip` ENABLE KEYS */;
DROP TABLE IF EXISTS `page_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `page_cards` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `page` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `section` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` varchar(1200) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'building',
  `color` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'navy',
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `anchor` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `featured` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `page_section` (`page`,`section`)
) ENGINE=InnoDB AUTO_INCREMENT=347 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `page_cards` DISABLE KEYS */;
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (17,'about-us','values','Construction','We build with precision, strength and attention to every detail.','building','navy',1,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (18,'about-us','values','Contracting','We deliver reliable contracting solutions with integrity and complete accountability.','handshake','teal',2,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (19,'about-us','values','Creativity','We bring innovative ideas and smart thinking to every challenge we solve.','bulb','navy',3,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (20,'about-us','values','Innovation','We embrace new technologies and modern methods to deliver better, faster and smarter.','gear','teal',4,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (25,'about-us','process','Understand','We listen, assess and understand your requirements in detail.','chat','navy',1,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (26,'about-us','process','Plan','We plan strategically to ensure efficiency, quality and feasibility.','compass','navy',2,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (27,'about-us','process','Execute','We execute with precision, maintaining safety and quality at every stage.','worker','navy',3,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (28,'about-us','process','Deliver','We deliver on time with a focus on client satisfaction and long-term value.','clipboard','navy',4,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (33,'about-us','commitment','Quality Workmanship','We uphold the highest standards in craftsmanship and quality across every project.','shield','sky',1,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (34,'about-us','commitment','Reliable Solutions','We deliver practical, durable and cost-effective solutions you can rely on.','handshake','sky',2,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (35,'about-us','commitment','Professional Execution','Our experienced team ensures safe, efficient and professional project execution.','team','sky',3,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (36,'about-us','commitment','Customer Focus','We focus on building lasting relationships through trust, transparency and performance.','customer','sky',4,1,NULL,'',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (122,'services','capabilities','Prefabricated Steel Framed Buildings & Portacabin Industries','','building','sky',1,1,'media/services/prefab.webp','prefabricated-steel-framed-buildings-portacabin-industries',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (123,'services','capabilities','Custom Designed Portable Buildings & Workshops','','home','sky',2,1,'media/services/portable.webp','custom-designed-portable-buildings-workshops',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (124,'services','capabilities','Steel Fabrication & Installation of Warehouses & Hangars','','warehouse','sky',3,1,'media/services/hangar.webp','steel-fabrication-installation-of-warehouses-hangars',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (125,'services','capabilities','Secondary Steel Fabrication & Installation','','gear','sky',4,1,'media/services/steel.webp','secondary-steel-fabrication-installation',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (126,'services','capabilities','Electro-Mechanical Works','','bolt','sky',5,1,'media/services/mechanical.webp','electro-mechanical-works',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (127,'services','capabilities','Internal Furnishing Design & Construction','','sofa','sky',6,1,'media/services/furnishing.webp','internal-furnishing-design-construction',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (128,'services','core','Civil Construction & Contracting','Steel Fixing & Reinforcement Works\nFormwork & Shuttering Works\nConcrete Pouring & Related Works\nGeneral Civil Construction Works','building','sky',1,1,'media/services/civil.webp','civil-construction',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (129,'services','core','Annual Maintenance Contracts (AMC)','Residential & Estate Villa Maintenance\nLuxury Villas & Palaces Maintenance\nResidential & Commercial Tower Maintenance\nCommercial Buildings & Office Maintenance\nPreventive & Corrective Maintenance\nComprehensive Facilities Maintenance Solutions','wrench','sky',2,1,'media/services/amc.webp','annual-maintenance',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (130,'services','core','Interior Fit-Out & Turnkey Solutions','Gypsum Ceiling & Partition Works\nDecorative Wall Panelling & Cladding\nFloor & Wall Tiling Works\nInternal & External Plastering Works\nPainting & Decorative Finishing\nComplete Interior Renovation & Refurbishment\nFull-Scope Interior Fit-Out & Turnkey Execution','sofa','sky',3,1,'media/services/fitout.webp','interior-fit-out',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (261,'projects','facilities','Bawabat Al Sharq Mall','Technical Staff / Manpower Support','building','navy',1,1,'media/projects/facilities-1.webp','bawabat-al-sharq-mall',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (262,'projects','facilities','Al Ain Mall','Technical Staff / Manpower Support','building','navy',2,1,'media/projects/facilities-2.webp','al-ain-mall',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (263,'projects','facilities','Bloom Properties','Technical Staff / Manpower Support','building','navy',3,1,'media/projects/facilities-3.webp','bloom-properties',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (264,'projects','facilities','Emirates Facilities Management','Technical Staff / Manpower Support','building','navy',4,1,'media/projects/facilities-4.webp','emirates-facilities-management',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (278,'projects','civil','Baniyas Mall Villa – Phase 2','Scope: Steel & Shuttering Works\nClient: Baniyas Investment & Development Company','building','navy',1,1,'media/projects/civil-1.webp','baniyas-mall-villa-phase-2',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (279,'projects','civil','Conversion of Shed-1 into Office Building, Zayed Port','Scope: Steel & Shuttering Works\nClient: Ali & Sons Contracting Company','building','navy',2,1,'media/projects/civil-2.webp','conversion-of-shed-1-into-office-building-zayed-port',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (280,'projects','civil','Saadiyat Villas','Scope: Steel & Shuttering Works\nClient: Shapoorji Pallonji Group','building','navy',3,1,'media/projects/civil-3.webp','saadiyat-villas',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (281,'projects','civil','Danah Bay – Plot 172, Al Marjan Island, RAK','Scope: Steel & Shuttering Works\nClient: Ali & Sons Contracting Company','building','navy',4,1,'media/projects/civil-4.webp','danah-bay-plot-172-al-marjan-island-rak',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (282,'projects','civil','Bloom General Tower','Scope: Steel & Shuttering Works\nClient: Bloom Properties','building','navy',5,1,'media/projects/civil-5.webp','bloom-general-tower',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (283,'projects','civil','Container Terminal 2','Scope: Steel & Shuttering Works\nClient: Ali & Sons Contracting','building','navy',6,1,'media/projects/civil-6.webp','container-terminal-2',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (284,'projects','civil','Sunset Villas / Estate Villas, Nurai Island','Scope: Steel & Shuttering Works\nClient: Nurai Island / Nurai Hamedi','building','navy',7,1,'media/projects/civil-7.webp','sunset-villas-estate-villas-nurai-island',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (285,'projects','civil','Zayed Port – Shed Conversion into Office Building','Scope: Steel & Shuttering Works\nClient: Ali & Sons Contracting Company','building','navy',8,1,'media/projects/civil-8.webp','zayed-port-shed-conversion-into-office-building',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (286,'projects','civil','Hessa Plot Project (G+3), Plot No. 375–3466, Al Barsha 3, Dubai','Scope: Steel & Shuttering Works\nClient: Ali & Sons Contracting Company','building','navy',9,1,'media/projects/civil-9.webp','hessa-plot-project-g-3-plot-no-375-3466-al-barsha-3-du',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (287,'projects','civil','Al Zaytuna Mosque, Plot No. 1133, Al Dhahid, Sharjah','Scope: Steel & Shuttering Works\nClient: Investor Building Contracting','building','navy',10,1,'media/projects/civil-10.webp','al-zaytuna-mosque-plot-no-1133-al-dhahid-sharjah',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (288,'projects','civil','Sobha Hartland II','Scope: Steel & Shuttering Works\nClient: Sobha Contracting LLC','building','navy',11,1,'media/projects/civil-11.webp','sobha-hartland-ii',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (289,'projects','civil','G+2P+12F+ Residential Building, Plot No. 6488619, Wadi Al Safa 5, Dubai','Scope: Steel & Shuttering Works\nClient: BNS Contracting / Grid Properties','building','navy',12,1,'media/projects/civil-12.webp','g-2p-12f-residential-building-plot-no-6488619-wadi-al-sa',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (290,'projects','civil','RD8 – Villa, Riyadh City','Scope: Private Villa Construction – Civil / MEP\nClient: Muna Sultan Eissa Sulaiman Alameri','building','navy',13,1,'media/projects/civil-13.webp','rd8-villa-riyadh-city',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (309,'projects','interior','Al Faris Crane – Head Office','','building','navy',1,1,'media/projects/interior-1.webp','al-faris-crane-head-office',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (310,'projects','interior','Dr. Joy Dental Clinic – Jumeirah, Dubai (Al Wasl Road)','','building','navy',2,1,'media/projects/interior-2.webp','dr-joy-dental-clinic-jumeirah-dubai-al-wasl-road',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (311,'projects','interior','Patchi Chocolate – Al Quoz','','building','navy',3,1,'media/projects/interior-3.webp','patchi-chocolate-al-quoz',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (312,'projects','interior','Dubai Heights Academy','','building','navy',4,1,'media/projects/interior-4.webp','dubai-heights-academy',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (313,'projects','interior','Etihad Accommodation – Entrance, Abu Dhabi','','building','navy',5,1,'media/projects/interior-5.webp','etihad-accommodation-entrance-abu-dhabi',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (314,'projects','interior','Conversion of Shed into Office – Port Zayed','','building','navy',6,1,'media/projects/interior-6.webp','conversion-of-shed-into-office-port-zayed',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (315,'projects','interior','Estate Villa – 23, Nurai Island','','building','navy',7,1,'media/projects/interior-7.webp','estate-villa-23-nurai-island',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (316,'projects','interior','Boom Mini Market – Reem Island','','building','navy',8,1,'media/projects/interior-8.webp','boom-mini-market-reem-island',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (317,'projects','interior','Mr. Salem Abdullah Private Villa – Khalifa City','','building','navy',9,1,'media/projects/interior-9.webp','mr-salem-abdullah-private-villa-khalifa-city',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (318,'projects','interior','Emirates Heritage Club – 6th, 7th & 8th Floors','','building','navy',10,1,'media/projects/interior-10.webp','emirates-heritage-club-6th-7th-8th-floors',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (319,'projects','interior','Dragon Mall Extension – Hoarding Works','','building','navy',11,1,'media/projects/interior-11.webp','dragon-mall-extension-hoarding-works',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (320,'projects','interior','Bawabat Al Sharq Mall – Mosque','','building','navy',12,1,'media/projects/interior-12.webp','bawabat-al-sharq-mall-mosque',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (321,'projects','interior','Pizza Cut & Wendy’s – Abu Dhabi ADNOC','','building','navy',13,1,'media/projects/interior-13.webp','pizza-cut-wendy-s-abu-dhabi-adnoc',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (322,'projects','interior','Estate Villa – 29, Nurai Island','','building','navy',14,1,'media/projects/interior-14.webp','estate-villa-29-nurai-island',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (323,'projects','interior','Al Fattan Mosque – Dubai Park, Exit No. 5, Sheikh Road','','building','navy',15,1,'media/projects/interior-15.webp','al-fattan-mosque-dubai-park-exit-no-5-sheikh-road',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (324,'projects','interior','Newgen Clinic – Concord Tower, Dubai','','building','navy',16,1,'media/projects/interior-16.webp','newgen-clinic-concord-tower-dubai',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (325,'projects','interior','Ali & Sons – Head Office','','building','navy',17,1,'media/projects/interior-17.webp','ali-sons-head-office',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (326,'projects','interior','X-Peng Car Showroom – Sheik Syed Road, Dubai','','building','navy',18,1,'media/projects/interior-18.webp','x-peng-car-showroom-sheik-syed-road-dubai',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (334,'projects','residential','Estate Villa – 23, Nurai Island','AMC / Property Maintenance','building','navy',1,1,'media/projects/residential-1.webp','estate-villa-23-nurai-island',1);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (335,'projects','residential','Arzana Tower','AMC / Property Maintenance','building','navy',2,1,'media/projects/residential-2.webp','arzana-tower',1);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (336,'projects','residential','Ramhan Tower','AMC / Property Maintenance','building','navy',3,1,'media/projects/residential-3.webp','ramhan-tower',1);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (337,'projects','residential','Emirates Tower','AMC / Property Maintenance','building','navy',4,1,'media/projects/residential-4.webp','emirates-tower',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (338,'projects','residential','Ganadah Tower','Technical Staff / Manpower Support','building','navy',5,1,'media/projects/residential-5.webp','ganadah-tower',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (339,'projects','residential','Al Heel Tower','Technical Staff / Manpower Support','building','navy',6,1,'media/projects/residential-6.webp','al-heel-tower',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (340,'projects','residential','Al Waha Tower','Technical Staff / Manpower Support','building','navy',7,1,'media/projects/residential-7.webp','al-waha-tower',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (344,'contact-us','form','Civil Construction & Contracting','','building','navy',1,1,NULL,'civil-construction-contracting',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (345,'contact-us','form','Annual Maintenance Contracts (AMC)','','building','navy',2,1,NULL,'annual-maintenance-contracts-amc',0);
INSERT INTO `page_cards` (`id`, `page`, `section`, `title`, `summary`, `icon`, `color`, `sort_order`, `visible`, `image`, `anchor`, `featured`) VALUES (346,'contact-us','form','Interior Fit-Out & Turnkey Solutions','','building','navy',3,1,NULL,'interior-fit-out-turnkey-solutions',0);
/*!40000 ALTER TABLE `page_cards` ENABLE KEYS */;
DROP TABLE IF EXISTS `page_sections`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `page_sections` (
  `page` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `data` json NOT NULL,
  PRIMARY KEY (`page`,`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `page_sections` DISABLE KEYS */;
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','commitment','{\"image\": \"media/about/commitment.webp\", \"label\": \"Our Commitment\", \"title\": \"Committed to Quality in Every Detail.\", \"show_cards\": true, \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','connect','{\"image\": \"media/about/connect.webp\", \"title\": \"Let\'s Build Something Great Together.\", \"button_link\": \"/contact-us\", \"description\": \"Connect with DEMURON to discuss your upcoming construction requirements.\", \"show_button\": true, \"button2_link\": \"/services\", \"button_label\": \"Get in Touch\", \"show_button2\": true, \"show_section\": true, \"button2_label\": \"Explore Our Services\"}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','hero','{\"image\": \"media/about/hero.webp\", \"label\": \"About Demuron\", \"title\": \"Building Foundations.\\nCreating Possibilities.\", \"description\": \"DEMURON is a UAE-based construction and contracting company delivering dependable engineering, infrastructure, and building solutions tailored to modern industrial and commercial demands.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','process','{\"label\": \"How We Work\", \"title\": \"From Planning to Project Delivery\", \"show_cards\": true, \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','purpose','{\"show_vision\": true, \"vision_text\": \"To become a trusted and respected name in the UAE’s construction and technical services industry, recognised for the quality of our work, the integrity of our people, and the lasting value we create. We aspire to shape environments that respond to evolving needs, enhance everyday experiences, and contribute to a more sustainable and thoughtfully built future.\", \"mission_text\": \"To transform our clients’ aspirations into functional, inspiring, and enduring spaces through skilled workmanship, thoughtful design, and responsible execution. We are committed to delivering integrated construction, technical, maintenance, and interior solutions with uncompromising attention to safety, quality, and detail, while building lasting relationships through transparency, reliability, and respect for every commitment we make.\", \"show_mission\": true, \"show_section\": true, \"vision_title\": \"Our Vision\", \"mission_title\": \"Our Mission\"}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','values','{\"label\": \"What Defines Us\", \"title\": \"The Values Behind Our Work\", \"show_cards\": true, \"description\": \"Our values shape the way we build, collaborate and deliver solutions that create long-term impact.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('about-us','who','{\"body\": \"Demuron is a UAE-based company specialising in construction, technical manpower, maintenance, and interior fit-out solutions for residential and commercial developments.\\n\\nFounded on the principles of integrity, craftsmanship, and accountability, Demuron brings together technical expertise and a practical understanding of how spaces are built, enhanced, and maintained.\\n\\nAt Demuron, every project begins with understanding our clients’ aspirations. From initial planning to final execution and ongoing maintenance, we approach every detail with care, transparency, and a commitment to quality.\", \"image\": \"media/about/who-building.webp\", \"label\": \"Who We Are\", \"title\": \"Building Expertise\\nThrough Experience.\", \"image2\": \"media/about/who-team.webp\", \"closing\": \"Our philosophy is simple — Dream. Design. Deliver. We believe that every remarkable space begins with a vision, takes shape through thoughtful planning, and comes to life through disciplined execution.\", \"show_images\": true, \"show_closing\": true, \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('contact-us','connect','{\"image\": \"media/contact-us/connect.webp\", \"label\": \"Let\'s Connect\", \"title\": \"Have a Project in Mind?\", \"highlight\": \"Let’s\", \"title_end\": \"Talk.\", \"button_link\": \"/contact-us#enquiry\", \"description\": \"Reach out to our team for expert guidance, innovative solutions and a partnership you can trust.\", \"show_button\": true, \"button_label\": \"Get in Touch\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('contact-us','form','{\"label\": \"Get in Touch\", \"title\": \"We\'d Love to\\nHear From\", \"form_text\": \"Share a few details about your requirements and our team can follow up with you.\", \"highlight\": \"You.\", \"name_hint\": \"Your full name\", \"email_hint\": \"you@example.com\", \"form_title\": \"Tell Us About Your Project.\", \"name_label\": \"Full Name\", \"phone_hint\": \"+971 50 123 4567\", \"show_email\": true, \"show_phone\": true, \"description\": \"Our team is ready to assist you. Reach out to us using any of the following channels.\", \"email_label\": \"Email Address\", \"phone_label\": \"Phone Number\", \"button_label\": \"Send Enquiry\", \"company_hint\": \"Your company name\", \"message_hint\": \"Tell us more about your project...\", \"service_hint\": \"Select a service\", \"show_address\": true, \"show_section\": true, \"company_label\": \"Company Name\", \"location_hint\": \"City or Area\", \"message_label\": \"Message\", \"service_label\": \"Service Interested In\", \"location_label\": \"Project Location\", \"success_message\": \"Thank you. Your enquiry has been sent and our team will follow up with you.\"}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('contact-us','hero','{\"image\": \"media/contact-us/hero.webp\", \"label\": \"Contact Demuron\", \"title\": \"Let\'s Build\", \"highlight\": \"Something\", \"title_end\": \"Together.\", \"description\": \"Have a construction project, maintenance requirement or business enquiry? Get in touch with our team to discuss your requirements.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('contact-us','location','{\"label\": \"Our Location\", \"title\": \"Find Our\", \"show_map\": true, \"highlight\": \"Office.\", \"map_query\": \"Wavez Residence, Wadi Al Safa 2, Dubai, UAE\", \"description\": \"Visit us at our office in Dubai.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','civil','{\"title\": \"Major Civil Construction Projects\", \"show_cards\": true, \"description\": \"Delivering large-scale infrastructure and civil construction projects with precision, safety and reliability.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','connect','{\"image\": \"media/projects/connect.webp\", \"label\": \"Let\'s Build Something Great\", \"title\": \"Have a\", \"highlight\": \"Project\", \"title_end\": \"in Mind?\", \"button_link\": \"/contact-us\", \"description\": \"Let\'s discuss your requirements and explore how DEMURON can support your next project.\", \"show_button\": true, \"button2_link\": \"/contact-us\", \"button_label\": \"Request a Quote\", \"show_button2\": true, \"show_section\": true, \"button2_label\": \"Contact Us\"}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','facilities','{\"title\": \"Facilities Management & Technical Manpower Support\", \"show_cards\": true, \"description\": \"Comprehensive AMC and property maintenance solutions that ensure quality, safety and long-term value.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','hero','{\"tab1\": \"Property Maintenance\", \"tab2\": \"Civil Construction\", \"tab3\": \"Interior Fit-Out\", \"image\": \"media/projects/hero.webp\", \"label\": \"Our Project Experience\", \"title\": \"Projects That\\nReflect Our\", \"highlight\": \"Expertise.\", \"description\": \"Explore DEMURON\'s experience across property maintenance, major civil construction and interior fit-out projects.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','interior','{\"title\": \"Completed Interior Fit-Out Projects\", \"show_cards\": true, \"description\": \"High-quality interior fit-out and finishing solutions tailored to residential, commercial and corporate spaces.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('projects','residential','{\"title\": \"Residential & Commercial Property Maintenance\", \"show_cards\": true, \"description\": \"Comprehensive AMC and property maintenance solutions that ensure quality, safety and long-term value.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('services','capabilities','{\"image\": \"media/services/cranes.webp\", \"label\": \"Our Additional Capabilities\", \"title\": \"More Expertise. More Possibilities.\", \"show_cards\": true, \"description\": \"In addition to our core services, DEMURON offers capabilities across prefabricated structures, steel fabrication and specialist construction works.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('services','connect','{\"image\": \"media/services/cranes.webp\", \"title\": \"Let\'s Discuss Your Next Project.\", \"button_link\": \"/contact-us\", \"description\": \"Looking for reliable construction, maintenance or interior solutions? Get in touch with DEMURON to discuss your requirements.\", \"show_button\": true, \"button2_link\": \"/contact-us\", \"button_label\": \"Request a Quote\", \"show_button2\": true, \"show_section\": true, \"button2_label\": \"Contact Us\"}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('services','core','{\"label\": \"What We Do\", \"title\": \"Our Core Services\", \"show_cards\": true, \"description\": \"Comprehensive construction, maintenance and interior solutions designed to meet residential and commercial project requirements.\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('services','hero','{\"image\": \"media/services/hero.webp\", \"label\": \"Our Services\", \"title\": \"Complete Construction\\n& Maintenance Solutions.\", \"button_link\": \"/contact-us\", \"description\": \"From civil construction and contracting to comprehensive maintenance and interior fit-out solutions, DEMURON supports diverse project requirements with professional execution.\", \"show_button\": true, \"button_label\": \"Discuss Your Project\", \"show_section\": true}');
INSERT INTO `page_sections` (`page`, `name`, `data`) VALUES ('services','promise','{\"image\": \"media/services/commitment.webp\", \"title\": \"Our Commitment\", \"description\": \"Delivering Quality Workmanship, Reliable Maintenance and Complete Construction Solutions.\", \"show_section\": true}');
/*!40000 ALTER TABLE `page_sections` ENABLE KEYS */;
DROP TABLE IF EXISTS `seo_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `seo_settings` (
  `page_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `meta_title` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `meta_description` varchar(320) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `primary_keywords` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `secondary_keywords` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`page_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `seo_settings` DISABLE KEYS */;
/*!40000 ALTER TABLE `seo_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `social_links`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `social_links` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `url` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `sort_order` smallint unsigned NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `social_links` DISABLE KEYS */;
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (34,'LinkedIn','',1);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (35,'YouTube','',2);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (36,'Facebook','',3);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (37,'Twitter','',4);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (38,'Google Business','',5);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (39,'Instagram','',6);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (40,'WhatsApp','',7);
INSERT INTO `social_links` (`id`, `title`, `url`, `sort_order`) VALUES (41,'Telegram','',8);
/*!40000 ALTER TABLE `social_links` ENABLE KEYS */;
DROP TABLE IF EXISTS `user_permissions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_permissions` (
  `user_id` int unsigned NOT NULL,
  `page_key` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `can_view` tinyint(1) NOT NULL DEFAULT '0',
  `can_add` tinyint(1) NOT NULL DEFAULT '0',
  `can_edit` tinyint(1) NOT NULL DEFAULT '0',
  `can_delete` tinyint(1) NOT NULL DEFAULT '0',
  PRIMARY KEY (`user_id`,`page_key`),
  CONSTRAINT `fk_permissions_user` FOREIGN KEY (`user_id`) REFERENCES `admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `user_permissions` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_permissions` ENABLE KEYS */;
DROP TABLE IF EXISTS `whatwedo_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `whatwedo_cards` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL,
  `summary` varchar(160) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `icon` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'worker',
  `link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '/services',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `whatwedo_cards` DISABLE KEYS */;
INSERT INTO `whatwedo_cards` (`id`, `title`, `summary`, `icon`, `link`, `image`, `sort_order`, `visible`) VALUES (7,'Civil Construction & Contracting','Building strong foundations for a better tomorrow.','worker','/services#civil-construction','media/home/do-civil.webp',1,1);
INSERT INTO `whatwedo_cards` (`id`, `title`, `summary`, `icon`, `link`, `image`, `sort_order`, `visible`) VALUES (8,'Annual Maintenance Contracts','Reliable maintenance for long-term performance.','wrench','/services#annual-maintenance','media/home/do-amc.webp',2,1);
INSERT INTO `whatwedo_cards` (`id`, `title`, `summary`, `icon`, `link`, `image`, `sort_order`, `visible`) VALUES (9,'Interior Fit-Out & Turnkey Solutions','Transforming spaces with complete solutions.','sofa','/services#interior-fit-out','media/home/do-fitout.webp',3,1);
/*!40000 ALTER TABLE `whatwedo_cards` ENABLE KEYS */;
DROP TABLE IF EXISTS `whatwedo_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `whatwedo_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `whatwedo_settings` DISABLE KEYS */;
INSERT INTO `whatwedo_settings` (`id`, `label`, `title`, `highlight`, `show_section`, `show_cards`) VALUES (1,'What We Do','Complete Solutions.','One Trusted Partner.',1,1);
/*!40000 ALTER TABLE `whatwedo_settings` ENABLE KEYS */;
DROP TABLE IF EXISTS `work_cards`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `work_cards` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sort_order` smallint unsigned NOT NULL,
  `visible` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `work_cards` DISABLE KEYS */;
INSERT INTO `work_cards` (`id`, `title`, `category`, `image`, `sort_order`, `visible`) VALUES (7,'Estate Villa – 23, Nurai Island','AMC / Property Maintenance','media/home/work-villa.webp',1,1);
INSERT INTO `work_cards` (`id`, `title`, `category`, `image`, `sort_order`, `visible`) VALUES (8,'Arzana Tower','AMC / Property Maintenance','media/home/work-arzana.webp',2,1);
INSERT INTO `work_cards` (`id`, `title`, `category`, `image`, `sort_order`, `visible`) VALUES (9,'Ramhan Tower','AMC / Property Maintenance','media/home/work-ramhan.webp',3,1);
/*!40000 ALTER TABLE `work_cards` ENABLE KEYS */;
DROP TABLE IF EXISTS `work_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `work_settings` (
  `id` tinyint unsigned NOT NULL,
  `label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `title` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `highlight` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `description` varchar(400) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_label` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `button_link` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `show_section` tinyint(1) NOT NULL DEFAULT '1',
  `show_cards` tinyint(1) NOT NULL DEFAULT '1',
  `show_button` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

/*!40000 ALTER TABLE `work_settings` DISABLE KEYS */;
INSERT INTO `work_settings` (`id`, `label`, `title`, `highlight`, `description`, `button_label`, `button_link`, `image`, `show_section`, `show_cards`, `show_button`) VALUES (1,'Our Selected Work','Projects That Reflect Our','Expertise.','Explore our landmark projects that showcase our commitment to quality, innovation and lasting impact.','View All Projects','/projects','media/home/work-bg.webp',1,1,1);
/*!40000 ALTER TABLE `work_settings` ENABLE KEYS */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `enquiries`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `enquiries` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `company_name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `service` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `project_location` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('unread','read') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'unread',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `read_at` timestamp NULL DEFAULT NULL,
  `archived_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_enquiries_status` (`status`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `enquiry_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `enquiry_log` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_enquiry_log` (`ip_address`,`created_at`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `login_attempts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `login_attempts` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `ip_address` varchar(45) COLLATE utf8mb4_unicode_ci NOT NULL,
  `identifier` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL,
  `attempted_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_attempts_ip_time` (`ip_address`,`attempted_at`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
DROP TABLE IF EXISTS `email_settings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `email_settings` (
  `id` tinyint unsigned NOT NULL,
  `provider` enum('gmail','hostinger','other') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gmail',
  `smtp_host` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `smtp_port` smallint unsigned NOT NULL DEFAULT '587',
  `encryption` enum('tls','ssl') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'tls',
  `email_id` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `password_enc` text COLLATE utf8mb4_unicode_ci,
  `from_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `from_email` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `reply_to` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `notify_to` varchar(190) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

