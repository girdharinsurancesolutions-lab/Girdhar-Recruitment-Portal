# Supabase setup

The app now has a Supabase client and email/password sign-in screen. A Supabase project and its credentials are still required before authentication can work.

## 1. Create the project
1. Open https://supabase.com/dashboard and create a new project.
2. Keep the database region in India if available and appropriate.
3. Save the database password privately. Do not put it in GitHub or ChatGPT.

## 2. Create the database
1. Open the project's SQL Editor.
2. Copy and run `supabase/migrations/202612070001_initial_schema.sql`.
3. In Authentication settings, configure the allowed site URL and redirect URLs for the eventual deployed app.

## 3. Create the first admin
1. In Authentication → Users, invite/create the admin user with email confirmation as required.
2. Copy that user's UUID.
3. Run this SQL after replacing the placeholder:
   `update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';`
4. Create team accounts through the trusted admin workflow. New signups receive the least-privilege recruiter role; do not expose public sign-up on a production recruitment portal.

## 4. Configure the frontend
1. In Project Settings → API, copy the Project URL and the publishable/anon public key.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `npm install` and `npm run dev`.

Only the publishable/anon key belongs in the browser. Never use the service_role key in Vite, browser code, or Git.

## Current scope and safeguards
- Database tables: profiles, recruitment_leads, candidate_documents, lead_activities.
- Row Level Security is enabled on all four tables.
- Role model: admin, recruiter, verifier, processor.
- Profile role changes are not permitted through the client; assign the first admin manually in SQL.
- Candidate document files should be stored in a private Storage bucket with narrowly scoped policies before enabling uploads.
- Do not upload real identity documents until private storage, retention, consent, access logs and review procedures are in place.
- Supabase credentials have not been supplied or connected by this commit; backend activation is pending project setup.
