-- MySQL dump 10.13  Distrib 8.0.41, for Linux (x86_64)
--
-- Host: localhost    Database: catering_services
-- ------------------------------------------------------
-- Server version	8.0.41-0ubuntu0.22.04.1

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

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `google_id` varchar(50) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `auth_provider` enum('manual','google') DEFAULT 'manual',
  `profile_picture` varchar(500) DEFAULT NULL,
  `email_verified` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `google_id` (`google_id`),
  UNIQUE KEY `phone_number` (`phone_number`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,NULL,'9559323312','Shivam Jaiswal','shivamjaiswal9628@gmail.com','$2b$10$w9Xf5mqEDk5fd5.PzViRpezFvXWYJPKse2nr10qQ..iuBHdjE9usm','manual',NULL,1,'2025-03-01 07:39:59'),(8,NULL,'+919559323312','Shivam Jaiswal','sjit323312@gmail.com','$2b$10$zhLUx8vhbP8h2W3BKtY5yugDH9YgVnMQjpeYAM12uFmPCPC44GGdm','manual',NULL,1,'2025-03-01 08:08:01'),(9,NULL,'8052587373','Suryansh Pandey','suryanshpandey2026@gmail.com','$2b$10$ccg2q7KP9f831VGXKCN2OeBm.dKLOGdetWvWd0rdo5ud/8jenro7W','manual',NULL,1,'2025-03-01 09:44:49'),(11,NULL,'6390353896','Shivam Gupta','shivamgupta90353@gmail.com','$2b$10$7rPYzNOjEHkHfJwMNnuxd.CDatlVQ/osTSdodlDfqysoQPctGp0yC','manual',NULL,1,'2025-03-01 16:54:08'),(12,NULL,'7394854063','Prakhar Srivastav','prakhar292004@gmail.com','$2b$10$lSCNcGa4aIIbqKMW6uQqY.Y3HpWPbqeS5yJtNmXdGf1G2Zg4Ks8b6','manual',NULL,1,'2025-03-01 17:27:14'),(13,NULL,'9161898201','Abhishek Srivastava','abhishek.kahi@gmail.com','$2b$10$xPAiIe6a/aOvJt5R4NrH7.E2HDOZbO4N1aEefnVlgFRpqxlkicUfC','manual',NULL,1,'2025-03-01 17:34:27'),(14,NULL,'8917013963','Harshita Mishra','harshitamishrahz040@gmail.com','$2b$10$10K9IZkY4KbrvVVXk0Rine2XvO6xoDyJ85rerWEPX1T/.7uV8Ccaq','manual',NULL,1,'2025-03-01 17:56:52'),(15,NULL,'_tfgg&gg','Gghh','chhhhb@hygyy.com','$2b$10$tmv3agwJq7IH7jgC6yBqeeRLx5Dl88pMkLbQPzeuTPwhngnTwfGIC','manual',NULL,0,'2025-03-02 12:17:19');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-17 18:37:13
