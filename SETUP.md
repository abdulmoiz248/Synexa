# Synexa Authentication Setup

This project includes complete authentication with Supabase, including email/password signup and OAuth providers (Google & GitHub).

## Features

- ✅ Email/Password Authentication
- ✅ OAuth (Google & GitHub)
- ✅ Protected Dashboard Route
- ✅ Automatic session management
- ✅ User profile data storage in Supabase

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be fully initialized

### 2. Configure Environment Variables

1. Copy `.env.example` to `.env.local`
2. Get your Supabase credentials:
   - Go to Project Settings > API
   - Copy the Project URL to `NEXT_PUBLIC_SUPABASE_URL`
   - Copy the anon/public key to `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Set Up Supabase Database

Run the following SQL in your Supabase SQL Editor to create the `synexa_users` table:

```sql
-- Create synexa_users table
CREATE TABLE IF NOT EXISTS public.synexa_users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.synexa_users ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own profile"
  ON public.synexa_users
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.synexa_users
  FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.synexa_users
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create function to automatically create user profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.synexa_users (id, email, full_name, avatar_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to call function on user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON public.synexa_users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();
```

### 4. Configure OAuth Providers

#### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials > Create Credentials > OAuth 2.0 Client ID
5. Add authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
6. Copy Client ID and Client Secret
7. In Supabase Dashboard: Authentication > Providers > Google
8. Enable Google and paste your credentials

#### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in:
   - Application name: Synexa
   - Homepage URL: `http://localhost:3000` (or your domain)
   - Authorization callback URL: `https://<your-project-ref>.supabase.co/auth/v1/callback`
4. Copy Client ID and generate Client Secret
5. In Supabase Dashboard: Authentication > Providers > GitHub
6. Enable GitHub and paste your credentials

### 5. Configure Email Settings (Optional)

For production, configure your own SMTP server:
1. Go to Authentication > Email Templates
2. Customize email templates
3. Configure SMTP in Project Settings > Auth > SMTP Settings

### 6. Run the Application

```bash
npm install
npm run dev
```

Visit:
- Signup: http://localhost:3000/signup
- Login: http://localhost:3000/login
- Dashboard: http://localhost:3000/dashboard

## Project Structure

```
src/
├── app/
│   ├── signup/
│   │   └── page.tsx          # Signup page with email & OAuth
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── dashboard/
│   │   ├── page.tsx          # Protected dashboard (server component)
│   │   └── DashboardClient.tsx  # Dashboard UI (client component)
│   └── auth/
│       └── callback/
│           └── route.ts      # OAuth callback handler
├── lib/
│   └── supabase/
│       ├── client.ts         # Client-side Supabase client
│       └── server.ts         # Server-side Supabase client
└── middleware.ts             # Auth middleware for route protection
```

## How It Works

1. **Middleware**: Protects routes and refreshes auth tokens
2. **Client Component**: Handles user interactions and OAuth redirects
3. **Server Component**: Fetches user data securely server-side
4. **Database Trigger**: Automatically creates user profile on signup
5. **RLS Policies**: Ensures users can only access their own data

## Adding More Tables

When creating additional tables, always use the `synexa_` prefix:

```sql
CREATE TABLE public.synexa_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.synexa_users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.synexa_posts ENABLE ROW LEVEL SECURITY;

-- Add appropriate RLS policies
CREATE POLICY "Users can view their own posts"
  ON public.synexa_posts
  FOR SELECT
  USING (auth.uid() = user_id);
```

## Security Notes

- Environment variables are validated at runtime
- All routes are protected with middleware
- Row Level Security (RLS) enabled on all tables
- User sessions are automatically refreshed
- HTTPS required for OAuth in production

## Troubleshooting

### OAuth not working in development
- Make sure redirect URLs match exactly in provider settings
- Use `http://localhost:3000/auth/callback` for local testing
- Check browser console for errors

### Email confirmation not received
- Check Supabase email rate limits (development has limits)
- Configure custom SMTP for production
- Check spam folder

### Database errors
- Ensure RLS policies are correctly configured
- Check if triggers are created successfully
- Verify foreign key constraints

## Next Steps

- [ ] Add password reset functionality
- [ ] Implement email change workflow
- [ ] Add profile editing page
- [ ] Create additional protected routes
- [ ] Add user avatars upload
- [ ] Implement role-based access control
