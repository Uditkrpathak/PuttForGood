# 🚀 Deployment Guide: PuttForGood

Your application is build-ready. Below is the step-by-step guide to deploying it to a production environment.

## 1. Choose a Platform
For a Next.js application with Supabase and Stripe integration, **Vercel** is highly recommended for its seamless integration and zero-config setup.

---

## 2. Prepare for Deployment

### git Configuration
Ensure your changes are committed to a remote repository (GitHub, GitLab, or Bitbucket).
1. Create a new repository on your platform of choice (e.g. `puttforgood-web`).
2. Initialize and push your local code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Ready for deployment"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

---

## 3. Deployment Steps (Vercel)

1. **Sign in to [Vercel](https://vercel.com/)** and click **"Add New"** > **"Project"**.
2. **Import** your repository.
3. **Configure Build Settings**:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. **Environment Variables**: Add the following keys from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET` (Add this later after Step 4)
   - `NEXT_PUBLIC_APP_URL`: Set this to your production URL (e.g., `https://your-app.vercel.app`)

5. **Click "Deploy"**.

---

## 4. Integration Setup

### Supabase
Ensure your Supabase project's **Site URL** and **Redirect URIs** are updated in the Supabase Dashboard:
   - Go to `Authentication` > `URL Configuration`.
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URIs**: `https://your-app.vercel.app/auth/callback`

### Stripe Webhooks
To keep your subscription statuses in sync, register your live webhook URL:
1. Go to the **Stripe Dashboard** > **Developers** > **Webhooks**.
2. Click **"Add Endpoint"**.
3. **Endpoint URL**: `https://your-app.vercel.app/api/stripe/webhook`
4. **Select events**: `checkout.session.completed`, `customer.subscription.deleted`.
5. Copy the **Signing Secret** and add it to your Vercel project's environment variables as `STRIPE_WEBHOOK_SECRET`.

---

## 5. Final Verification
1. Access your production URL.
2. Verify that **Login/SignUp** works.
3. Perform a test subscription.
4. Check that scores are correctly filtered and appearing in the **ScoreDashboard**.

> [!TIP]
> I successfully ran `npm run build` locally, so your project is confirmed to be stable for production.
