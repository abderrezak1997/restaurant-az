-- Restaurant AZ Initial Data
-- البيانات الأولية لمطعم AZ

-- مسح البيانات القديمة
TRUNCATE TABLE order_items, orders, menu_items CASCADE;

-- إدراج البيتزا
INSERT INTO menu_items (id, category, name, description, price, image) VALUES
('p1', 'pizzas', 'Margherita', 'Fresh tomato sauce, mozzarella, basil', 1740.00, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'),
('p2', 'pizzas', 'Pepperoni', 'Tomato sauce, mozzarella, pepperoni', 2010.00, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop'),
('p3', 'pizzas', 'Vegetarian', 'Tomato sauce, mozzarella, bell peppers, mushrooms, olives', 1875.00, 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&h=300&fit=crop'),
('p4', 'pizzas', 'BBQ Chicken', 'BBQ sauce, mozzarella, grilled chicken, red onions', 2145.00, 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'),
('p5', 'pizzas', 'Hawaiian', 'Tomato sauce, mozzarella, ham, pineapple', 1942.00, 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&h=300&fit=crop'),
('p6', 'pizzas', 'Quattro Formaggi', 'Four cheese blend: mozzarella, gorgonzola, parmesan, ricotta', 2277.00, 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop');

-- إدراج التاكو
INSERT INTO menu_items (id, category, name, description, price, image) VALUES
('t1', 'tacos', 'Beef Taco', 'Seasoned beef, lettuce, cheese, tomato, sour cream', 1205.00, 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop'),
('t2', 'tacos', 'Chicken Taco', 'Grilled chicken, lettuce, cheese, pico de gallo', 1138.00, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop'),
('t3', 'tacos', 'Fish Taco', 'Battered fish, cabbage slaw, chipotle mayo', 1339.00, 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400&h=300&fit=crop'),
('t4', 'tacos', 'Veggie Taco', 'Black beans, corn, lettuce, cheese, avocado', 1071.00, 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=300&fit=crop'),
('t5', 'tacos', 'Carnitas Taco', 'Slow-cooked pork, cilantro, onions, lime', 1272.00, 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=400&h=300&fit=crop'),
('t6', 'tacos', 'Shrimp Taco', 'Grilled shrimp, cabbage, chipotle cream sauce', 1473.00, 'https://images.unsplash.com/photo-1588117305388-c2631a279f82?w=400&h=300&fit=crop');

-- رسالة نجاح
SELECT 'تم إدراج ' || COUNT(*) || ' عنصر في القائمة بنجاح!' as message FROM menu_items;
