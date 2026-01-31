-- =====================================================
-- ADMIN USER SETUP INSTRUCTIONS
-- =====================================================
-- 
-- To access the admin dashboard and view leads:
--
-- STEP 1: Create a Supabase Auth user
-- Go to your Supabase Dashboard > Authentication > Users
-- Click "Add user" and create a user with email/password
-- Copy the user's UUID after creation
--
-- STEP 2: Run this script after replacing the UUID below
-- Replace 'YOUR_USER_UUID_HERE' with your actual user UUID
-- Replace 'your-email@example.com' with your actual email
--
-- =====================================================

-- Insert admin user (replace with your actual values)
INSERT INTO public.admin_users (id, email, is_admin)
VALUES (
  '0f18fd77-1b54-4e6a-8853-fc15a3b9fa01'::uuid,  -- Replace with your Supabase Auth user UUID
  'unit4logic.labs@gmail.com',     -- Replace with your email
  true
)
ON CONFLICT (id) DO UPDATE SET is_admin = true;

-- =====================================================
-- ALTERNATIVE: Use this query to make an existing user admin
-- if they already signed up through the app
-- =====================================================
-- 
-- INSERT INTO public.admin_users (id, email, is_admin)
-- SELECT id, email, true
-- FROM auth.users
-- WHERE email = 'your-email@example.com'
-- ON CONFLICT (id) DO UPDATE SET is_admin = true;
