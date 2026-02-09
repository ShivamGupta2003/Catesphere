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
-- Table structure for table `service_images`
--

DROP TABLE IF EXISTS `service_images`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `service_images` (
  `id` int NOT NULL AUTO_INCREMENT,
  `service_id` int NOT NULL,
  `image_url` varchar(500) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `service_id` (`service_id`),
  CONSTRAINT `service_images_ibfk_1` FOREIGN KEY (`service_id`) REFERENCES `services` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `service_images`
--

LOCK TABLES `service_images` WRITE;
/*!40000 ALTER TABLE `service_images` DISABLE KEYS */;
INSERT INTO `service_images` VALUES (1,1,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740822545/uploads/lklvwii3wll0wvqjuqe3.jpg'),(2,2,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740835263/uploads/aqk3fho3gwyk2ch6cncz.jpg'),(3,1,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847805/uploads/e9tjezz73aavuypd8lxb.jpg'),(4,1,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847819/uploads/risnupl7x6yyryxu1zer.avif'),(5,2,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847854/uploads/p4xxt9ighq8rx3cln8wn.jpg'),(6,2,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847877/uploads/r44wr2numl2my2bnmz6o.jpg'),(7,3,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847957/uploads/o3hlhxg0l9o8qbsmqajs.jpg'),(8,3,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847968/uploads/nvfkmx6jtm0oh4scnmsr.jpg'),(9,3,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740847977/uploads/trbti1jq8fpdl8ueotcz.jpg'),(10,4,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848479/uploads/mtifci7jt8b8lihzjyqa.webp'),(11,4,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848530/uploads/dbrwdkfxftw9u48nd8am.jpg'),(12,5,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848674/uploads/ooptarzwxym4am7xmzgb.jpg'),(13,5,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848686/uploads/yrt2obhssp3zg4gvd7mr.webp'),(14,5,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848697/uploads/pqo5c8opgjwyzfowooli.jpg'),(15,5,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740848717/uploads/aqlytgigddtpufelnd1y.jpg'),(16,6,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740849893/uploads/gsrstejneybxkxdtfnze.webp'),(17,6,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740849911/uploads/wzycxjmndnmtvm6gmi8a.avif'),(18,7,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850364/uploads/h5fhgt0v1pb8xo13cogs.jpg'),(19,7,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850377/uploads/driwancmbnzlvwifzspg.webp'),(20,7,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850386/uploads/daigxmqcsv4dnhs4jq8p.jpg'),(21,8,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850797/uploads/nl7knujonzltoyxcm8dm.webp'),(22,8,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850809/uploads/qenksuwsyhfjiys1juaa.avif'),(23,8,'https://res.cloudinary.com/dg1ww3zwu/image/upload/v1740850817/uploads/jrgdrmyrw8q2oiznvbpy.avif');
/*!40000 ALTER TABLE `service_images` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-04-17 18:37:10
