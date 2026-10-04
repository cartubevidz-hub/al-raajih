---
name: Manual bank-transfer enrolment
description: Product requirement for the public Tuhfatul Atfaal enrolment flow.
---

Use a WhatsApp-first manual bank-transfer flow: collect the student's name and email, open a prefilled WhatsApp draft requesting the Institute's bank details, and have staff verify the transfer before confirming the place. Do not add a payment-provider or WhatsApp API unless the user changes this direction. The current contact number is explicitly a temporary test number and must be replaced before publishing.

**Why:** The user wants learners to send the message from their own WhatsApp to avoid API setup, and said the current number will change later.

**How to apply:** Keep the message user-controlled: open a prefilled draft, then let the student review and send it. Do not label enrolment as paid or confirmed until staff verifies receipt. Ask for the replacement WhatsApp number before publishing.