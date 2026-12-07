# Girdhar Recruitment Portal

AI-powered recruitment operations portal for the Tata AIA Life Insurance recruitment workflow.

## Current build: 0.1.0
This repository contains the first responsive React + Vite dashboard foundation:
- Recruitment overview and pipeline snapshot
- Recruitment lead table with search
- Add-lead interaction (local preview state only)
- AI agent workspace cards for Riya, document verification and recruitment processing
- Responsive desktop and mobile navigation

## Run locally
```bash
npm install
npm run dev
```

## Important implementation status
This is the UI foundation, not a production-connected system yet. Lead records currently use demo data and browser memory only. Authentication, persistent database, role permissions, Meta/WhatsApp integrations, calling provider, document storage/verification and deployment must be configured before operational use.

## Planned next phases
1. Supabase project, database schema, authentication and row-level security.
2. Recruitment lead capture and source integrations.
3. Riya calling/follow-up workflow and WhatsApp messaging.
4. Document verification queue and recruitment processing workflow.
5. Audit logs, permissions, testing and deployment.

Do not commit API keys, access tokens, candidate identity documents or other secrets to this public repository. Use environment variables and a secure secret store for integrations.
