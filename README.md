# Quick start

1. This was tested with Node.js 22. 20 also works. You may want to do `nvm use`
2. `corepack pnpm i --frozen-lockfile`
3. `docker compose up`
4. `node src/main.js`

See the `main.js` file for comments on expected/actual output. Comment in/out
some blocks for different places with bugs

# Overview

This issue is that `Items.create()`, `Items.upsert()` and `Item.replace()`
throw plain error object, which cannot be caught by the surrounding code, 
resulting in unhandled rejection with cryptic error

Another issue is that code commonly uses form:

```
async someFunction() {
    return withDiagnostics(async () => {
        // Actual code
    })
}
```

Note no `await withDiagnostics()`. If code in callback throws, `someFunction()`
is not included in its stack trace, which makes debugging a bit more difficult
(one wants to know which operation fails)
