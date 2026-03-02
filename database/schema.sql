-- CREATE DATABASE IF NOT EXISTS matrimony_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- CREATE DATABASE u524940812_matrimony_db;
-- USE u524940812_matrimony_db;
-- USE matrimony_db;

CREATE TABLE admins (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('superadmin','admin') DEFAULT 'admin',
  is_active  TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE castes (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  slug          VARCHAR(200) NOT NULL UNIQUE,
  religion      VARCHAR(100),
  description   TEXT,
  banner_image  VARCHAR(255),
  meta_title    VARCHAR(255),
  meta_desc     VARCHAR(500),
  meta_keywords VARCHAR(500),
  is_active     TINYINT(1) DEFAULT 1,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE countries (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  slug          VARCHAR(200) NOT NULL UNIQUE,
  code          VARCHAR(10),
  description   TEXT,
  banner_image  VARCHAR(255),
  meta_title    VARCHAR(255),
  meta_desc     VARCHAR(500),
  meta_keywords VARCHAR(500),
  is_active     TINYINT(1) DEFAULT 1,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE users (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(150) NOT NULL,
  email          VARCHAR(150) NOT NULL UNIQUE,
  phone          VARCHAR(20),
  password       VARCHAR(255) NOT NULL,
  gender         ENUM('male','female','other'),
  dob            DATE,
  religion       VARCHAR(100),
  caste_id       INT UNSIGNED,
  country_id     INT UNSIGNED,
  city           VARCHAR(100),
  bio            TEXT,
  profile_pic    VARCHAR(255),
  is_active      TINYINT(1) DEFAULT 1,
  email_verified TINYINT(1) DEFAULT 0,
  created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_caste   (caste_id),
  INDEX idx_country (country_id),
  INDEX idx_active  (is_active),
  FOREIGN KEY (caste_id)   REFERENCES castes(id)    ON DELETE SET NULL,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE blog_categories (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(130) NOT NULL UNIQUE,
  description TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE blogs (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id    INT UNSIGNED,
  admin_id       INT UNSIGNED,
  title          VARCHAR(255) NOT NULL,
  slug           VARCHAR(300) NOT NULL UNIQUE,
  excerpt        VARCHAR(500),
  content        LONGTEXT NOT NULL,
  featured_image VARCHAR(255),
  status         ENUM('draft','published') DEFAULT 'draft',
  meta_title     VARCHAR(255),
  meta_desc      VARCHAR(500),
  meta_keywords  VARCHAR(500),
  views          INT UNSIGNED DEFAULT 0,
  published_at   TIMESTAMP NULL,
  created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug     (slug),
  INDEX idx_status   (status),
  INDEX idx_category (category_id),
  FOREIGN KEY (category_id) REFERENCES blog_categories(id) ON DELETE SET NULL,
  FOREIGN KEY (admin_id)    REFERENCES admins(id)          ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE pages (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title         VARCHAR(255) NOT NULL,
  slug          VARCHAR(300) NOT NULL UNIQUE,
  content       LONGTEXT,
  status        ENUM('draft','published') DEFAULT 'published',
  meta_title    VARCHAR(255),
  meta_desc     VARCHAR(500),
  meta_keywords VARCHAR(500),
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE enquiries (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150) NOT NULL,
  email      VARCHAR(150) NOT NULL,
  phone      VARCHAR(30),
  subject    VARCHAR(255),
  message    TEXT NOT NULL,
  status     ENUM('new','resolved','spam') DEFAULT 'new',
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status (status)
) ENGINE=InnoDB;

-- Default admin (password: Admin@123)
INSERT INTO admins (name, email, password, role) VALUES
('Super Admin', 'admin@matrimony.com',
 '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'superadmin');
