-- Add ministry column to media table
ALTER TABLE media ADD COLUMN IF NOT EXISTS ministry TEXT CHECK (ministry IN ('children', 'youth', 'women', 'reformance', 'general')) DEFAULT 'general';

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_media_ministry ON media(ministry);

-- Update existing media to have general ministry
UPDATE media SET ministry = 'general' WHERE ministry IS NULL;

-- Insert sample ministry-specific media
INSERT INTO media (title, description, media_type, url, ministry, is_featured, published_at) VALUES
  ('Children''s Worship Songs Collection', 'Our kids choir singing praises to God', 'video', 'https://www.youtube.com/watch?v=example1', 'children', true, NOW() - INTERVAL '5 days'),
  ('Sunday School Bible Stories', 'Teaching children the Word of God through stories', 'sermon', 'https://www.youtube.com/watch?v=example2', 'children', false, NOW() - INTERVAL '12 days'),
  ('Youth Revival Night Highlights', 'Powerful worship from our youth group', 'video', 'https://www.youtube.com/watch?v=example3', 'youth', true, NOW() - INTERVAL '8 days'),
  ('Youth Podcast: Finding Purpose', 'A devotional for young people seeking God''s will', 'podcast', 'https://example.com/podcast/youth1', 'youth', false, NOW() - INTERVAL '14 days'),
  ('Women''s Prayer Breakfast 2024', 'Photos from our annual women''s gathering', 'photo', '/placeholder.svg?height=400&width=600', 'women', true, NOW() - INTERVAL '30 days'),
  ('Sisters in Christ: Weekly Devotional', 'Encouraging words for women of faith', 'podcast', 'https://example.com/podcast/women1', 'women', false, NOW() - INTERVAL '7 days'),
  ('Reformance Outreach Documentation', 'Video highlights from community service', 'video', 'https://www.youtube.com/watch?v=example4', 'reformance', true, NOW() - INTERVAL '20 days'),
  ('Reformance Worship Night Live', 'Live worship recording from our transformative evening', 'sermon', 'https://www.youtube.com/watch?v=example5', 'reformance', false, NOW() - INTERVAL '25 days');
