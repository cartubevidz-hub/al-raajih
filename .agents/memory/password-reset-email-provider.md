---
name: Password reset email provider
description: Provider choice and scope for sending course password-reset emails.
---

Password-reset emails should use the connected Gmail mailbox while the course site keeps its existing account system. Other course emails should stay on their existing sender unless the user asks to switch them too.

**Why:** The user chose Gmail to avoid requiring a custom sending domain for password resets while keeping course users on the current login system.

**How to apply:** Route password-reset delivery through Gmail. Do not migrate verification, invitation, or other course email flows to Gmail without a separate request.