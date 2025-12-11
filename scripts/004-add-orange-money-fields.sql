-- Add phone_number and payment_method columns to donations table if they don't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'donations' AND column_name = 'phone_number'
  ) THEN
    ALTER TABLE donations ADD COLUMN phone_number TEXT;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'donations' AND column_name = 'payment_method'
  ) THEN
    ALTER TABLE donations ADD COLUMN payment_method TEXT DEFAULT 'stripe';
  END IF;
END $$;
