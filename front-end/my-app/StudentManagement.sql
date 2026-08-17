/*==========================================================
    STUDENT MANAGEMENT DATABASE
==========================================================*/

IF DB_ID('StudentManagement') IS NOT NULL
BEGIN
    ALTER DATABASE StudentManagement
    SET SINGLE_USER WITH ROLLBACK IMMEDIATE;

    DROP DATABASE StudentManagement;
END
GO

/*==========================================================
    CREATE DATABASE
==========================================================*/

CREATE DATABASE StudentManagement;
GO

USE StudentManagement;
GO

/*==========================================================
    TABLE: CLASSES
==========================================================*/

CREATE TABLE Classes
(
    ClassId INT IDENTITY(1,1) PRIMARY KEY,

    ClassName NVARCHAR(100) NOT NULL UNIQUE,

    Description NVARCHAR(255),

    CreatedAt DATETIME NOT NULL DEFAULT GETDATE()
);
GO

/*==========================================================*
* TABLE: TEACHER
*==========================================================*/

CREATE TABLE Teacher
(
    TeacherId INT IDENTITY(1,1) PRIMARY KEY,

    TeacherCode VARCHAR(20) NOT NULL UNIQUE,

    FullName NVARCHAR(100) NOT NULL,

    Gender BIT NOT NULL,

    Birthday DATE NOT NULL,

    Phone VARCHAR(15),

    Email VARCHAR(100) UNIQUE,

    Address NVARCHAR(255),

    CreatedAt DATETIME NOT NULL DEFAULT GETDATE()
);
GO

/*==========================================================
    TABLE: STUDENTS
==========================================================*/

CREATE TABLE Students
(
    StudentId INT IDENTITY(1,1) PRIMARY KEY,

    StudentCode VARCHAR(20) NOT NULL UNIQUE,

    FullName NVARCHAR(100) NOT NULL,

    Gender BIT NOT NULL,

    Birthday DATE NOT NULL,

    Phone VARCHAR(15),

    Email VARCHAR(100) UNIQUE,

    Address NVARCHAR(255),

    Score DECIMAL(4,2)
        CHECK(Score >= 0 AND Score <= 10),

    ClassId INT NOT NULL,

    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),

    UpdatedAt DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_Students_Classes
        FOREIGN KEY(ClassId)
        REFERENCES Classes(ClassId)
        ON DELETE CASCADE
);
GO

/*==========================================================
    TABLE: USERS
==========================================================*/

CREATE TABLE Users
(
    UserId INT IDENTITY(1,1) PRIMARY KEY,

    Username NVARCHAR(50) NOT NULL UNIQUE,

    Password NVARCHAR(255) NOT NULL,

    FullName NVARCHAR(100) NOT NULL,

    Role NVARCHAR(20) NOT NULL
        CHECK(Role IN ('Admin','Teacher','Student')),

    StudentId INT NULL,

    CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_Users_Students
        FOREIGN KEY(StudentId)
        REFERENCES Students(StudentId)
);
GO

/*==========================================================
    INSERT CLASSES
==========================================================*/

INSERT INTO Classes
(
    ClassName,
    Description
)
VALUES
(N'Công nghệ thông tin',N'Lớp CNTT'),
(N'Kế toán',N'Lớp Kế toán'),
(N'Marketing',N'Lớp Marketing'),
(N'Quản trị kinh doanh',N'Lớp QTKD'),
(N'Ngôn ngữ Anh',N'Lớp English');
GO

/*==========================================================*
* INSERT TEACHERS
*==========================================================*/

INSERT INTO Teacher
(
    TeacherCode,
    FullName,
    Gender,
    Birthday,
    Phone,
    Email,
    Address
)
VALUES
(
    'GV001',
    N'Nguyễn Văn Giáo',
    1,
    '1985-03-15',
    '0901111111',
    'nguyengiao@gmail.com',
    N'Hà Nội'
),
(
    'GV002',
    N'Trần Thị Lan',
    0,
    '1988-07-20',
    '0902222222',
    'tranlan@gmail.com',
    N'Hồ Chí Minh'
),
(
    'GV003',
    N'Lê Văn Minh',
    1,
    '1982-11-10',
    '0903333333',
    'levanminh@gmail.com',
    N'Đà Nẵng'
);
GO

/*==========================================================
    INSERT STUDENTS
==========================================================*/

INSERT INTO Students
(
    StudentCode,
    FullName,
    Gender,
    Birthday,
    Phone,
    Email,
    Address,
    Score,
    ClassId
)
VALUES
('SV001',N'Nguyễn Văn A',1,'2003-05-15','0901234567','vana@gmail.com',N'Hà Nội',8.50,1),
('SV002',N'Trần Thị B',0,'2002-11-20','0987654321','thib@gmail.com',N'Hồ Chí Minh',9.20,3),
('SV003',N'Lê Văn C',1,'2003-02-10','0912345678','levanc@gmail.com',N'Đà Nẵng',7.80,2),
('SV004',N'Phạm Thị D',0,'2004-07-18','0933333333','phamd@gmail.com',N'Hải Phòng',8.90,1),
('SV005',N'Hoàng Văn E',1,'2002-09-09','0944444444','hoange@gmail.com',N'Cần Thơ',6.70,5),
('SV006',N'Đỗ Thị F',0,'2003-01-25','0955555555','dof@gmail.com',N'Huế',9.60,4),
('SV007',N'Nguyễn Văn G',1,'2003-03-12','0966666666','vang@gmail.com',N'Bình Dương',8.10,3),
('SV008',N'Trần Thị H',0,'2004-10-02','0977777777','thih@gmail.com',N'Đồng Nai',7.30,2),
('SV009',N'Phan Văn I',1,'2002-06-28','0988888888','phani@gmail.com',N'Quảng Nam',5.90,4),
('SV010',N'Võ Thị K',0,'2003-12-05','0999999999','vok@gmail.com',N'Khánh Hòa',9.80,5);
GO

/*==========================================================
    INSERT USERS
==========================================================*/

INSERT INTO Users
(
    Username,
    Password,
    FullName,
    Role,
    StudentId
)
VALUES
('admin','123456',N'Administrator','Admin',NULL),

('teacher','123456',N'Nguyễn Văn Giáo','Teacher',NULL),

('sv001','123456',N'Nguyễn Văn A','Student',1),

('sv002','123456',N'Trần Thị B','Student',2);
GO

/*==========================================================*
* ADD TEACHER TO CLASSES
*==========================================================*/

ALTER TABLE Classes
ADD TeacherId INT NULL;
GO

ALTER TABLE Classes
ADD CONSTRAINT FK_Classes_Teacher
FOREIGN KEY (TeacherId)
REFERENCES Teacher(TeacherId);
GO

/*==========================================================*
* ASSIGN TEACHERS TO CLASSES
*==========================================================*/

UPDATE Classes
SET TeacherId =
    CASE ClassId
        WHEN 1 THEN 1  -- Công nghệ thông tin -> GV001
        WHEN 2 THEN 2  -- Kế toán             -> GV002
        WHEN 3 THEN 3  -- Marketing            -> GV003
        WHEN 4 THEN 3  -- Quản trị kinh doanh  -> GV003
        WHEN 5 THEN 2  -- Ngôn ngữ Anh         -> GV002
    END;
GO

/*==========================================================*
* ADD TEACHER ID TO USERS
*==========================================================*/

ALTER TABLE Users
ADD TeacherId INT NULL;
GO

ALTER TABLE Users
ADD CONSTRAINT FK_Users_Teacher
FOREIGN KEY (TeacherId)
REFERENCES Teacher(TeacherId);
GO

/*==========================================================*
* LINK TEACHER USER TO TEACHER PROFILE
*==========================================================*/

UPDATE Users
SET TeacherId = 1
WHERE Username = 'teacher'
  AND Role = 'Teacher';
GO

/*==========================================================*
* TEACHER PROFILE
*==========================================================*/

SELECT
    u.UserId,
    u.Username,
    u.Role,
    t.TeacherCode,
    t.FullName,
    t.Gender,
    t.Birthday,
    t.Phone,
    t.Email,
    t.Address
FROM Users u
INNER JOIN Teacher t
    ON u.TeacherId = t.TeacherId
WHERE u.Username = 'teacher';
GO

/*==========================================================
    LOGIN TEST
==========================================================*/

SELECT *
FROM Users
WHERE Username='sv001'
AND Password='123456';
GO

/*==========================================================
    STUDENT PROFILE
==========================================================*/

SELECT
    u.Username,
    u.Role,
    s.StudentCode,
    s.FullName,
    s.Email,
    s.Phone,
    s.Score,
    c.ClassName
FROM Users u
INNER JOIN Students s
    ON u.StudentId = s.StudentId
INNER JOIN Classes c
    ON s.ClassId = c.ClassId
WHERE u.Username='sv001';
GO

/*==========================================================
    VIEW ALL STUDENTS
==========================================================*/

SELECT
    s.StudentId,
    s.StudentCode,
    s.FullName,
    CASE
        WHEN s.Gender=1 THEN N'Nam'
        ELSE N'Nữ'
    END AS Gender,
    s.Birthday,
    s.Phone,
    s.Email,
    s.Score,
    c.ClassName
FROM Students s
INNER JOIN Classes c
ON s.ClassId=c.ClassId;
GO

/*==========================================================
    DASHBOARD
==========================================================*/

SELECT COUNT(*) AS TotalStudents
FROM Students;
GO

SELECT COUNT(*) AS MaleStudents
FROM Students
WHERE Gender=1;
GO

SELECT COUNT(*) AS FemaleStudents
FROM Students
WHERE Gender=0;
GO

SELECT COUNT(*) AS TotalClasses
FROM Classes;
GO

SELECT AVG(Score) AS AverageScore
FROM Students;
GO

/*==========================================================
    SEARCH
==========================================================*/

SELECT *
FROM Students
WHERE FullName LIKE N'%Nguyễn%'
OR Email LIKE '%gmail%';
GO

/*==========================================================
    SORT
==========================================================*/

SELECT *
FROM Students
ORDER BY Score DESC;
GO

/*==========================================================
    PAGINATION
==========================================================*/

SELECT *
FROM Students
ORDER BY StudentId
OFFSET 0 ROWS
FETCH NEXT 10 ROWS ONLY;
GO

/*==========================================================
    VIEW TEACHER BY CLASSES
==========================================================*/
SELECT
    c.ClassId,
    c.ClassName,
    t.TeacherCode,
    t.FullName AS TeacherName,
    t.Phone,
    t.Email
FROM Classes c
INNER JOIN Teacher t
    ON c.TeacherId = t.TeacherId;
GO

/*==========================================================*
* TEACHER - CLASSES
*==========================================================*/

SELECT
    t.TeacherId,
    t.TeacherCode,
    t.FullName AS TeacherName,
    c.ClassId,
    c.ClassName,
    c.Description
FROM Teacher t
INNER JOIN Classes c
    ON t.TeacherId = c.TeacherId
ORDER BY t.TeacherId, c.ClassId;
GO

UPDATE Users
SET TeacherId = 1
WHERE Username = 'teacher'
  AND Role = 'Teacher';
GO