IF DB_ID('ShopEaseDB') IS NULL
    CREATE DATABASE ShopEaseDB;
GO
USE ShopEaseDB;
GO

IF OBJECT_ID('dbo.Users', 'U') IS NULL
CREATE TABLE dbo.Users (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(100) NOT NULL,
    email NVARCHAR(150) NOT NULL UNIQUE,
    passwordHash NVARCHAR(255) NOT NULL,
    createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME()
);
GO

IF OBJECT_ID('dbo.Products', 'U') IS NULL
CREATE TABLE dbo.Products (
    id INT IDENTITY(1,1) PRIMARY KEY,
    name NVARCHAR(150) NOT NULL,
    description NVARCHAR(500) NULL,
    category NVARCHAR(80) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    popularity INT NOT NULL DEFAULT 0,
    imageUrl NVARCHAR(500) NULL,
    stock INT NOT NULL DEFAULT 20
);
GO

IF OBJECT_ID('dbo.Orders', 'U') IS NULL
CREATE TABLE dbo.Orders (
    id INT IDENTITY(1,1) PRIMARY KEY,
    userId INT NOT NULL FOREIGN KEY REFERENCES dbo.Users(id),
    total DECIMAL(10,2) NOT NULL,
    status NVARCHAR(40) NOT NULL DEFAULT 'Confirmed',
    createdAt DATETIME2 NOT NULL DEFAULT SYSDATETIME()
);
GO

IF OBJECT_ID('dbo.OrderItems', 'U') IS NULL
CREATE TABLE dbo.OrderItems (
    id INT IDENTITY(1,1) PRIMARY KEY,
    orderId INT NOT NULL FOREIGN KEY REFERENCES dbo.Orders(id),
    productId INT NOT NULL FOREIGN KEY REFERENCES dbo.Products(id),
    quantity INT NOT NULL,
    unitPrice DECIMAL(10,2) NOT NULL
);
GO

IF OBJECT_ID('dbo.CartItems', 'U') IS NULL
CREATE TABLE dbo.CartItems (
    id INT IDENTITY(1,1) PRIMARY KEY,
    userId INT NOT NULL FOREIGN KEY REFERENCES dbo.Users(id),
    productId INT NOT NULL FOREIGN KEY REFERENCES dbo.Products(id),
    quantity INT NOT NULL,
    CONSTRAINT UQ_Cart_User_Product UNIQUE(userId, productId)
);
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Products)
BEGIN
 INSERT INTO dbo.Products (name, description, category, price, popularity, imageUrl, stock) VALUES
 ('Wireless Headphones', 'Comfortable wireless headphones with clear sound.', 'Electronics', 3499, 95, 'https://images.unsplash.com/photo-1509330621519-3b1b3e6d6f2a?w=700', 25),
 ('Smart Watch', 'Everyday smartwatch with activity tracking.', 'Electronics', 5999, 88, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', 18),
 ('Classic Backpack', 'Lightweight backpack for school and travel.', 'Accessories', 2299, 76, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700', 30),
 ('Running Shoes', 'Comfortable shoes for daily walks and running.', 'Fashion', 4299, 91, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700', 16),
 ('Desk Lamp', 'Minimal LED desk lamp for your study table.', 'Home', 1799, 65, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700', 22),
 ('Coffee Mug', 'Ceramic mug for tea and coffee.', 'Home', 699, 58, 'https://images.unsplash.com/photo-1514228742587-6b1558f5829a?w=700', 50),
 ('Cotton T-Shirt', 'Soft everyday cotton T-shirt.', 'Fashion', 1299, 80, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700', 40),
 ('Sunglasses', 'Modern lightweight sunglasses.', 'Accessories', 1599, 72, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700', 20);
END;
GO
