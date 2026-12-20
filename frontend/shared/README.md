# @future-einzo/shared

Code both frontends (`future_einzo_app`, `future_einzo_portal`) need and must keep identical.
Consumed as TypeScript source through the npm workspace: there is no build step.

| Module | What | Why it is shared |
|---|---|---|
| `domain.ts` | Roles, admission statuses, class levels, blood groups, `Account`, `AuthResponse` | These mirror backend choices; two copies drift. |
| `casing.ts` | `fromServer` / `toServer` (snake_case ↔ camelCase) | The wire format. Getting it wrong silently writes blank records. |
| `http.ts` | `createHttpClient`, `requireBaseUrl`, `errorMessage` | Token storage, the `Authorization: Token` header, 401 handling. |

Keep it small: only what is genuinely common belongs here. App-specific code (Dexie, routing, UI) stays in the apps.

```bash
npm test --workspace @future-einzo/shared
```
