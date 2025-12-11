-- Add ministry column to events table
ALTER TABLE events ADD COLUMN IF NOT EXISTS ministry TEXT CHECK (ministry IN ('children', 'youth', 'women', 'reformance', 'general')) DEFAULT 'general';

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_events_ministry ON events(ministry);

-- Insert sample ministry events
INSERT INTO events (title, description, event_date, location, ministry, is_featured) VALUES
  ('Children''s Bible Camp', 'A fun-filled week of Bible stories, crafts, and games for kids ages 5-12', NOW() + INTERVAL '14 days', 'Church Hall', 'children', true),
  ('Sunday School Teacher Training', 'Equipping our teachers with new methods and materials', NOW() + INTERVAL '21 days', 'Room 101', 'children', false),
  ('Kids Praise Night', 'An evening of worship songs and activities for children', NOW() + INTERVAL '30 days', 'Main Sanctuary', 'children', false),
  ('Youth Revival Weekend', 'Three days of powerful worship, teaching, and fellowship for young people', NOW() + INTERVAL '10 days', 'Church Campus', 'youth', true),
  ('Youth Sports Tournament', 'Football and basketball competition with teams from other churches', NOW() + INTERVAL '25 days', 'Sports Field', 'youth', false),
  ('Career Guidance Seminar', 'Helping young people discover God''s purpose for their careers', NOW() + INTERVAL '35 days', 'Conference Room', 'youth', false),
  ('Women''s Prayer Breakfast', 'A morning of prayer, worship, and fellowship for women', NOW() + INTERVAL '7 days', 'Fellowship Hall', 'women', true),
  ('Sisters'' Retreat', 'Weekend getaway for spiritual renewal and sisterhood', NOW() + INTERVAL '45 days', 'Retreat Center', 'women', false),
  ('Women''s Health & Wellness Workshop', 'Taking care of body, mind, and spirit', NOW() + INTERVAL '18 days', 'Church Hall', 'women', false),
  ('Reformance Outreach Program', 'Community service and evangelism initiative', NOW() + INTERVAL '12 days', 'Various Locations', 'reformance', true),
  ('Reformance Leadership Training', 'Developing servant leaders for the Kingdom', NOW() + INTERVAL '28 days', 'Training Center', 'reformance', false),
  ('Reformance Night of Worship', 'An evening dedicated to praise and transformation', NOW() + INTERVAL '40 days', 'Main Sanctuary', 'reformance', false);
