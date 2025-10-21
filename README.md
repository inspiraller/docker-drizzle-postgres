# Pre-requisites
- docker desktop

# How to setup
- clone repo
- cd into repo
- pnpm i
- sh setup.sh

# How to teardown
- sh teardown.sh

# After setup, how to view created table running in docker
pnpm db:studio
- https://local.drizzle.studio/

# How to do e2e tests?
- cd into repo
- pnpx playwright install chromium
- pnpm test:e2e

