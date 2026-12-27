# SmartQueue architecture notes

## Decide before the authentication module
1. **SMS in India needs DLT registration.** MSG91 says it is mandatory for businesses sending SMS
   (https://msg91.com/help/dlt-registration-in-india). A third-party note says a business entity is
   required and individuals may not qualify (https://github.com/Kuruin/MediSynth/issues/11).
   Unconfirmed: ask MSG91 support, and ask the college whether it has a DLT registration you can use.
2. **Render free limits** (https://render.com/docs/free): free Postgres expires after 30 days, free web
   services sleep after 15 idle minutes (about 1 minute to wake), and SMTP ports are blocked.
   Use a different managed Postgres or pay, and send email through an HTTPS API.

## Gaps and conflicts in the spec, with proposed fixes
| Issue | Proposal |
|---|---|
| Nothing says when an appointment "enters the queue" | Customer or staff checks in on the day; `POST /queue/generate` is check-in |
| Every service would issue its own A001 | Prefix per service; unique (centre, service, date, number) |
| "Call next" and "serving" are separate actions, but there is no status between them | Waiting, Called, Serving, Completed, Skipped, Cancelled ("absent" = Skipped) |
| Resend cooldown and attempt limits have nowhere to live | Add `otp_requests` (no OTP values stored) |
| Audit logs required, no table | Add `audit_logs` |
| Operating hours, holidays, priority rules have no tables | Add `centre_hours`, `centre_holidays`, `priority_rules` |
| Staff need queue actions but only `/admin/*` exists | Add `/staff/*` routes, checked against `staff_assignments` |
| Reminders need something to trigger them | A scheduled job; it cannot rely on a sleeping free server |
| Vercel and Render are different sites, so refresh cookies are third-party | Proxy REST through a Vercel `/api` rewrite; HttpOnly cookie |
| WebSockets connect to the backend directly | Authenticate with the access token in the first message |
| `/ml/predict-wait` could trust client numbers | Server computes the features from the database |
| `ml/` is outside the backend deploy folder | `ml/` trains; the exported model is loaded from inside `backend/` |
| Time zones | Store UTC; the operating day is in Asia/Kolkata |

## ER diagram (draft)
```mermaid
erDiagram
  users ||--o{ appointments : books
  users ||--o{ staff_assignments : has
  users ||--o{ refresh_tokens : has
  users ||--o{ notifications : receives
  users ||--o{ audit_logs : performs
  service_centres ||--o{ services : offers
  service_centres ||--o{ counters : has
  service_centres ||--o{ centre_hours : opens
  service_centres ||--o{ centre_holidays : closes
  service_centres ||--o{ staff_assignments : employs
  counters ||--o{ staff_assignments : staffed_by
  services ||--o{ appointment_slots : schedules
  services ||--o{ priority_rules : uses
  appointment_slots ||--o{ appointments : holds
  appointments ||--o| queue_tokens : issues
  queue_tokens ||--o{ queue_events : logs
  queue_tokens ||--o| service_history : records
  counters ||--o{ queue_tokens : serves
```
`otp_requests` is keyed by mobile number, since the user may not exist yet.
Double booking: lock the slot row while checking capacity.

## Folder purposes
- `frontend/src/pages` screens; `components` reusable UI; `layouts` shared page frames
- `backend/app/routes` HTTP endpoints; `services` business logic; `models` tables;
  `schemas` request/response validation; `auth` JWT and roles; `config.py` settings
- `backend/tests` pytest; `ml` training and evaluation; `docs` design documents

Folders are added when a module first needs them.

## Module order
1. Foundation and landing page (done)
2. Database, models, migrations
3. OTP authentication and roles
4. Centres, services, counters, staff
5. Appointments
6. Tokens and queue
7. WebSockets and notifications
8. ML prediction and peak hours
9. Admin analytics
10. Deployment and final testing (tests are written with every module)
