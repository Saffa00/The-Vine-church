-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Allow public insert on newsletter_subscriptions" ON newsletter_subscriptions;

-- Create a permissive INSERT policy for anonymous users
CREATE POLICY "Allow anon insert on newsletter_subscriptions" ON newsletter_subscriptions
  FOR INSERT 
  TO anon
  WITH CHECK (true);

-- Also allow authenticated users to insert
CREATE POLICY "Allow authenticated insert on newsletter_subscriptions" ON newsletter_subscriptions
  FOR INSERT 
  TO authenticated
  WITH CHECK (true);

-- Allow reading own subscription (for checking if already subscribed)
CREATE POLICY "Allow anon select on newsletter_subscriptions" ON newsletter_subscriptions
  FOR SELECT 
  TO anon
  USING (true);
