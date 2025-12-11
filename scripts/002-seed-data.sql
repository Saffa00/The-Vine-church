-- Seed events data
INSERT INTO events (title, description, event_date, location, is_featured) VALUES
  ('Sunday Worship Service', 'Join us for our weekly Sunday worship service with praise, prayer, and the Word of God.', NOW() + INTERVAL '3 days', 'Main Sanctuary', true),
  ('Bible Study Wednesday', 'Midweek Bible study exploring the book of John. All are welcome.', NOW() + INTERVAL '5 days', 'Fellowship Hall', false),
  ('Youth Fellowship Night', 'A special evening for our young adults with games, worship, and fellowship.', NOW() + INTERVAL '10 days', 'Youth Center', true),
  ('Community Outreach Day', 'Serving our community with food distribution and prayer ministry.', NOW() + INTERVAL '14 days', 'Church Grounds', false),
  ('Annual Church Anniversary', 'Celebrating another year of God''s faithfulness. Special guest speakers and lunch provided.', NOW() + INTERVAL '30 days', 'Main Sanctuary', true);

-- Seed media data
INSERT INTO media (title, description, media_type, url, is_featured, published_at) VALUES
  ('Walking in Faith - Sunday Sermon', 'Pastor''s message on trusting God in uncertain times.', 'sermon', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', true, NOW() - INTERVAL '7 days'),
  ('The Power of Prayer', 'A powerful teaching on developing your prayer life.', 'sermon', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, NOW() - INTERVAL '14 days'),
  ('Weekly Devotional Podcast', 'Episode 45: Finding peace in the storm.', 'podcast', 'https://example.com/podcast/45', true, NOW() - INTERVAL '3 days'),
  ('Church Choir Performance', 'Our choir''s beautiful rendition of Amazing Grace.', 'video', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', false, NOW() - INTERVAL '21 days'),
  ('Easter Service 2024', 'Highlights from our Easter celebration service.', 'photo', '/placeholder.svg?height=400&width=600', true, NOW() - INTERVAL '60 days');
