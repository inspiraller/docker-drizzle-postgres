# Package.json - using drizzle-kit generate
**package.json
```json
{
	"scripts":{ 
    "db:generate": "drizzle-kit generate",
		"build:docker": "pnpm db:generate && pnpm build && tsc-alias --project tsconfig.node.json"
   }
}
```

# Dockerfile
```
 RUN pnpm build:docker
```

# What build args?
drizzle-kit generate uses
- db/schema.ts
(and its includes: ie)
- drizzle.config.ts

# So needs: 
- POSTGRES_USER,
  POSTGRES_PASSWORD,
  POSTGRES_DATABASE,
  POSTGRES_PORT,
  POSTGRES_HOST,
  POSTGRES_CONTAINER,
  DRIZZLE_OUT

# So instead of building in Docker
- build outside docker, then copy it in, to save having to provider docker build args and exposing them unnecessarily
