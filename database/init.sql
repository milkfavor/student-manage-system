-- 创建数据库（如果不存在）
CREATE DATABASE IF NOT EXISTS student_manage_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE student_manage_system;

-- 创建用户表
CREATE TABLE IF NOT EXISTS sys_user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL,
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 插入测试数据
INSERT INTO sys_user (username, password, role) VALUES
('admin', '123456', 'admin'),
('teacher1', '123456', 'teacher'),
('student1', '123456', 'student');