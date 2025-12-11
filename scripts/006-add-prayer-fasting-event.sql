-- Add Church Events for December 2025 and January 2026

-- Event 1: New Year's Eve Service - December 31, 2025 at 9:00 PM
INSERT INTO events (title, description, event_date, location, ministry, is_featured, image_url) VALUES
  (
    'New Year''s Eve Watch Night Service',
    'Join us as we usher in the new year together in prayer, praise, and worship. Come and be part of a powerful night of thanksgiving as we reflect on God''s faithfulness and step into 2026 with renewed hope and purpose.',
    '2025-12-31 21:00:00+00',
    'Main Sanctuary',
    'general',
    true,
    NULL
  );

-- Event 2: Three Days Dry Fast - January 1-3, 2026 at Headquarters Church
INSERT INTO events (title, description, event_date, location, ministry, is_featured, image_url) VALUES
  (
    'Three Days Dry Fast',
    'Join us as we begin the new year seeking God''s face through three powerful days of dry fasting. Together, we will dedicate ourselves to spiritual renewal, intercession for our families, church, and nation. Come prepared to encounter God in a fresh way as we press into His presence.',
    '2026-01-01 06:00:00+00',
    'Headquarters Church',
    'general',
    true,
    NULL
  );

-- Note: Run this script in Supabase SQL Editor
