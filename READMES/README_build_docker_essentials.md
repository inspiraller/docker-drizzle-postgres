# How to build in docker?
> Troubleshoot: 
```
inside docker container, built typescript file  - main.ts to main.js

main.ts
import { migrateDb } from "./migrate";
import { seedDb } from "./seed";
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/app/dist/db/migrate' imported from /app/dist/db/main.js
```

1. **package.json** 
- type: module
- script: 
```json
"build": "tsc --project tsconfig.node.json && tsc-alias --project tsconfig.node.json && node ./fix-imports.js"
```
> Will build files that are import { seedDb } from "./seed"; to import { seedDb } from "./seed.js";

2. **tsconfig.json**
```
{
  "extends": "./tsconfig.base.json",
  "compilerOptions": {
    "rootDir": ".",
    "moduleResolution": "node",
    "module": "ESNext",
    "noEmit": false,
    "allowImportingTsExtensions": false,
    "target": "ESNext",
    "outDir": "dist"
  },
  "include": ["src/types", "src/*", "src/**/*", "db/*", "db/**/*", "vite.config.ts"]
}
```

