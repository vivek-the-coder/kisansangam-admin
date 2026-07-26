# Admin Navigation Map — FigJam-aligned workflows

## Authoritative navigation source

**Active board:** https://www.figma.com/board/rEq7zHIhxgLCU37SZXkoBt/flowchart-adm  

**Superseded:** https://www.figma.com/board/HuJjCHY1gPl3pILuPZDy1C/01-Overview-Hub-Navigation — do not use for destination decisions.

Use the active board for source screen, action label, destination, back/cancel, success return, sidebar, and dashboard quick actions.

Preview mode keeps protected routes reachable. Hub CTAs wire into Batches C–H.

Visual recovery: **9 batches only** (no 10–11). Batches 1–3 = DIFF_REVIEW. Batches 4–9 = IMPLEMENTED (pixel gate not run). Navigation Repair Batch (P0) completed 2026-07-26.

## Dashboard paths (Navigation Repair)

### Urgent Actions
- Soil tests pending → `/soil/pending-assignments`
- Documents verification → `/users/pending-documents`
- Failed payments → `/finance/failed-payments`
- Land pending → `/land-leasing/pending-approvals`

### Quick Admin Actions
- Add Employee → `/employees/add`
- Assign Soil Test → `/soil/assign-employee`
- Verify Documents → `/users/pending-documents`
- Export Revenue Report → `/finance`
- Manage Subscriptions → `/subscriptions`

### Header primary CTA
Hub `PageMeta.primaryHref` drives the header button (Add Employee, Add Crop, Sync Prices, etc.).

### Dynamic details
- `/soil/bookings/[bookingId]` (preview uses shared mock detail; shows booking id)
- `/land-leasing/leases/[listingId]` (preview uses shared lease detail screen)

## Batch 4 paths (from authoritative board)

### User verification
- `/users` → Verify Documents → `/users/pending-documents`
- `/users` → View Full Profile → `/users/profile/demo`
- `/users` → Block User → `/users/block-confirmation`
- `/users/pending-documents` → Verify → `/users/profile/demo`
- `/users/pending-documents` → Reject → `/users`
- `/users/profile/demo` → Block User → `/users/block-confirmation`
- `/users/block-confirmation` → Cancel/Back → `/users/profile/demo`
- `/users/block-confirmation` → Confirm Block User → `/users`

### Subscription / finance
- `/subscriptions` → Manage → `/subscriptions/manage/demo`
- `/subscriptions/manage/demo` → Back → `/subscriptions`
- `/subscriptions/manage/demo` → View All Payments → `/finance`
- `/finance` → View Failed Payments → `/finance/failed-payments`
- `/finance/cost-profit` → View Failed Payments → `/finance/failed-payments`

### Employees
- `/employees` → + Add Employee → `/employees/add`
- `/employees/add` → Add Employee → `/employees/review-confirm`
- `/employees/add` → Cancel / Save as Draft → `/employees`
- `/employees/review-confirm` → Back → `/employees/add`
- `/employees/review-confirm` → Confirm → `/employees/added-success`
- `/employees/added-success` → Add Another → `/employees/add`
- `/employees/added-success` → View profile → `/employees`

### Soil testing
- `/soil` → Pending Assignments → `/soil/pending-assignments`
- `/soil` → View Report → `/soil/bookings/ST-2041`
- `/soil/pending-assignments` → Assign Employee → `/soil/assign-employee`
- `/soil/bookings/ST-2041` → Back → `/soil`
- Detail actions: Reassign → `/soil/reassign-visit`; Cancel → `/soil/cancel-request`; Push Report → `/soil/push-report`

### Land leasing
- `/land-leasing` → Pending Approvals → `/land-leasing/pending-approvals`
- Pending Approvals → View / Approve / Verify → `/land-leasing/leases/demo` (and existing approve/reject routes)

## Batch 5 paths (create / edit — Batch D)

### Crops
- `/data/crops` → Add → `/data/crops/add` → hub
- `/data/crops` → Edit → `/data/crops/edit/demo` → hub
- `/data/crops` → Disable → `/data/crops/disable-confirm` → hub

### Soil database
- `/data/soil` → Add → `/data/soil/add` → `/data/soil/save-confirmation` → hub
- `/data/soil` → Edit Rule → `/data/soil/edit-rule` → `/data/soil/review-changes` → save-confirmation → hub
- `/data/soil` → Add Crop Mapping → `/data/soil/add-crop-mapping` → review-changes → save-confirmation → hub

### Fertilizer
- `/data/fertilizer` → Add → `/data/fertilizer/add` → save-confirmation → hub
- `/data/fertilizer` → Edit → `/data/fertilizer/edit` → save-confirmation → hub
- `/data/fertilizer` → Crop Guide → `/data/fertilizer/crop-guide` → Edit / Duplicate
- Duplicate → `/data/fertilizer/duplicate` → `/data/fertilizer/edit`
- Disable → `/data/fertilizer/disable` → hub

### Notifications / language (add)
- `/data/notifications` → Add → `/data/notifications/add` → hub
- `/data/language` → Add → `/data/language/add` → `/data/language/save-success` (Batch F success still generic)

## Batch 6 paths (market / weather / notifications — Batch E)

### Market prices
- `/data/market-prices` → Edit → `/data/market-prices/edit` → update-success → hub
- `/data/market-prices` → Generate Alert → generate-alert → alert-success → hub
- `/data/market-prices` → History → `/data/market-prices/history`

### Weather alerts
- `/data/weather-alerts` → Add/Edit → save-success → hub
- Test → message-preview → hub
- Disable → hub

### Notifications (edit chain)
- `/data/notifications` → Edit → preview → send-test → hub

## Batch 7 paths (AI / language — Batch F)

### AI rules
- `/data/ai-rules` → Review → `/data/ai-rules/review` → Approve
- Edit Weights → `/data/ai-rules/update` → hub
- Simulate → Compare → Approve / Back
- Update → Publish → hub

### Language
- Add (Batch 5) → `/data/language/save-success`
- Auto-Fill → Mark Reviewed → save-success → hub
- Request Review → hub

## Batch 8 paths (soil field ops — Batch G)

- Create Task → Assign Task → booking detail
- Pending Assignments → Assign Employee → booking detail
- Booking → Reassign / Push Report / Cancel
- Push Report → pushed-success → hub
- Task detail → Push Report / Reassign

## Batch 9 paths (land leasing — Batch H)

- `/land-leasing` → Pending Approvals / listing → `/land-leasing/leases/demo`
- Listing → Approve → approval-success → Mark Active / hub
- Listing → Reject → rejected-success → hub
- Listing → Documents / Verification Documents
- Mark Active → hub
- Download Agreement → listing / hub

## Data catalogs (Batches 2–3)

`/data` hub cards → fertilizer, market-prices, weather-alerts, notifications, language, ai-rules, crops, soil.

## Browser / chrome

- Workflow back bar returns to parent hub
- Cancel returns to parent hub
- Success primary CTA returns to parent hub

## Excluded

- Figma `56:2` “image” — not a route
