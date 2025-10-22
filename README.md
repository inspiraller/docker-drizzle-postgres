# Pre-requisites
- docker desktop

# How to setup
- clone repo
- cd into repo

1. Install dependencies:
- pnpm i

2.  Create .env
- copy .env.example to .env
(Replace your .env as desired)

3. sh setup.sh

# How to teardown
- sh teardown.sh

# After setup, how to view created table running in docker
pnpm db:studio
- https://local.drizzle.studio/

# How to do e2e tests?
- cd into repo
- pnpx playwright install chromium
- pnpm test:e2e

