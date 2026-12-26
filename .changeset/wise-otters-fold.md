---
"payload-passkey": patch
---

fix(deps): update dependency @delmaredigital/payload-better-auth to ^0.40.0 (payload-4)

Payload 4 beta.13 and beta.14 are no longer supported because the updated dependency requires beta.15 or later. Users of sites without access rules on their `users` collection will see a new startup warning; define rules with the helpers the dependency exports, such as `isAdmin()`.
