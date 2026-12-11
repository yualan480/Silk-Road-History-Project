-- Italian brainrot-inspired Orbit Shop cosmetics.
-- Safe to run again; existing item IDs are left unchanged.
-- Cursor silhouettes are rendered by chat/shop-cursors.js.

insert into public.shop_items (id, name, kind, rarity, price, blurb, art, featured, sort) values
  ('fr_tungtung_sahur', 'Tung Tung Sahur Ring', 'frame', 'epic', 1450, 'A warm wooden-gold crown ring inspired by the Sahur meme.', '{"shape":"crown","c1":"#d98a42","c2":"#ffe0a3","glyph":"🪵"}', false, 710),
  ('fr_tralalero', 'Tralalero Splash Ring', 'frame', 'rare', 1050, 'A bright ocean-blue star ring for the shark meme.', '{"shape":"star","c1":"#19bde0","c2":"#426bff","glyph":"🦈"}', false, 720),
  ('fr_cappuccina', 'Ballerina Cappuccina Ring', 'frame', 'epic', 1650, 'A graceful pink-and-cream orbit ring.', '{"shape":"orbit","c1":"#ff9fca","c2":"#f6dfb4","glyph":"☕"}', false, 730),
  ('fr_bombardiro', 'Bombardiro Cloud Ring', 'frame', 'rare', 1150, 'A playful sky-blue cloud ring.', '{"shape":"cloud","c1":"#9ddcff","c2":"#647cff","glyph":"☁️"}', false, 740),
  ('cu_tungtung_wood', 'Tung Tung Sahur Cursor', 'cursor', 'rare', 980, 'A tiny wooden mascot pointer with a cheeky face.', '{"shape":"wood","c1":"#d98a42","c2":"#ffe0a3"}', false, 750),
  ('cu_tralalero_shark', 'Tralalero Shark Cursor', 'cursor', 'epic', 1450, 'A little blue shark pointer inspired by Tralalero Tralala.', '{"shape":"shark","c1":"#20c5e8","c2":"#3157d5"}', true, 760),
  ('cu_cappuccino_coffee', 'Cappuccino Cursor', 'cursor', 'uncommon', 650, 'A tiny steaming cappuccino cup pointer.', '{"shape":"coffee","c1":"#d59a65","c2":"#fff0d6"}', false, 770)
on conflict (id) do nothing;
