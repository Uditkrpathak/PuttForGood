-- 1. Create a secure function to check if the current user is an admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid() AND is_admin = true
  );
END;
$$;

-- 2. Allow Admins to see all profiles (Fixes the empty "Users" tab)
CREATE POLICY "Admins can view all profiles"
ON public.profiles
FOR SELECT
USING (public.is_admin());

-- 3. Allow Admins to see all winners (Fixes the empty "Pending Verifications" tab)
CREATE POLICY "Admins can view all winners"
ON public.winners
FOR SELECT
USING (public.is_admin());

-- 4. Allow Admins to view all draws (Fixes the Draws tab)
CREATE POLICY "Admins can view all draws"
ON public.draws
FOR SELECT
USING (public.is_admin());

-- 5. Allow Public to see Published Draws (So the /draws page works for users)
CREATE POLICY "Public Read Published Draws" 
ON public.draws
FOR SELECT 
USING (is_published = true);
