-- Create user_photos table for storing metadata about user-uploaded photos
-- Photos will be stored in Supabase Storage bucket "user-photos"

CREATE TABLE IF NOT EXISTS user_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  uploader_name TEXT,
  uploader_email TEXT,
  photo_url TEXT NOT NULL,
  thumbnail_url TEXT,
  service_date DATE,
  ministry TEXT CHECK (ministry IN ('children', 'youth', 'women', 'reformance', 'general')) DEFAULT 'general',
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE user_photos ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view approved photos
CREATE POLICY "Allow public read access on approved user_photos" ON user_photos
  FOR SELECT USING (is_approved = true);

-- Allow anyone to upload photos (insert only)
CREATE POLICY "Allow public insert on user_photos" ON user_photos
  FOR INSERT WITH CHECK (true);

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_user_photos_ministry ON user_photos(ministry);
CREATE INDEX IF NOT EXISTS idx_user_photos_is_approved ON user_photos(is_approved);
CREATE INDEX IF NOT EXISTS idx_user_photos_service_date ON user_photos(service_date);
