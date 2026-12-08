INSERT INTO products (name, description, price, category, stock, rating, emoji) VALUES
  ('Wireless Mouse', 'Ergonomic 2.4GHz wireless mouse with silent clicks and USB receiver.', 2500, 'Electronics', 24, 4.6, '🖱️'),
  ('Mechanical Keyboard', 'RGB mechanical keyboard with hot-swappable switches and aluminium frame.', 8500, 'Electronics', 14, 4.8, '⌨️'),
  ('Noise-Cancelling Headphones', 'Over-ear Bluetooth headphones with active noise cancellation.', 12500, 'Electronics', 10, 4.7, '🎧'),
  ('Smart Watch', 'Fitness and notification smart watch with heart-rate tracking.', 9800, 'Electronics', 18, 4.5, '⌚'),
  ('USB-C Hub', '7-in-1 USB-C hub with HDMI, USB ports and SD card reader.', 4200, 'Accessories', 30, 4.4, '🔌'),
  ('Laptop Stand', 'Adjustable aluminium laptop stand for comfortable desk posture.', 3500, 'Accessories', 20, 4.6, '💻'),
  ('Laptop Backpack', 'Water-resistant backpack with padded 15.6-inch laptop compartment.', 5600, 'Accessories', 16, 4.7, '🎒'),
  ('Ceramic Mug Set', 'Set of four minimal ceramic mugs for home or office use.', 2200, 'Home', 35, 4.5, '☕'),
  ('LED Desk Lamp', 'Dimmable LED desk lamp with three colour temperatures.', 3900, 'Home', 22, 4.6, '💡'),
  ('Aromatherapy Diffuser', 'Ultrasonic diffuser with ambient light and auto shut-off.', 3100, 'Home', 19, 4.3, '🌿'),
  ('Yoga Mat', 'Non-slip 6mm yoga mat with carrying strap.', 2800, 'Fitness', 28, 4.7, '🧘'),
  ('Adjustable Dumbbell', 'Space-saving adjustable dumbbell for home workouts.', 14500, 'Fitness', 8, 4.8, '🏋️')
ON CONFLICT DO NOTHING;
