# Repository cleanup inventory

Removed after checking source imports and runtime entry points:

| Removed files | Reason |
| --- | --- |
| `src/services/contact.service.ts`, `src/services/waitlist.service.ts` | Unused legacy service layer; active feature services live in `src/modules`. |
| `src/repositories/contact.repository.ts`, `src/repositories/waitlist.repository.ts`, `src/repositories/order.repository.ts` | Unused legacy repositories, including an order repository with no active order endpoint. |
| `src/lib/validations/index.ts` | Unused alternate schemas; feature schemas are authoritative. |
| `src/lib/rateLimit.ts` | Unused alternate Redis client and rate limiter. |
| `src/lib/mongodb.ts` | Replaced by lazy, retryable connection pooling in `src/infrastructure/database/mongodb.ts`. |
| `src/infrastructure/database/client.ts`, `src/infrastructure/database/schema.prisma` | Unused PostgreSQL/Prisma infrastructure; production repositories use MongoDB. |
| `extract_styles.py`, `process_image.py` | One-off inspection scripts with no application or asset preparation callers. |
| `scratch_css.css`, `scratch_html.html` | Unreferenced design scratch copies. |
| `tsconfig.tsbuildinfo` | Generated compiler cache; now ignored. |

Removed unused packages: Prisma/client, bcryptjs, jsonwebtoken, google-auth-library, and the corresponding authentication type packages. Removed the Prisma postinstall generation step. Active media preparation scripts and source assets are retained.

Moved historical reports from the root into `docs/`: `antigravity-seo-fixes-prompt.md`, `athlete-video-report.md`, `comprehensive_report.md`, `design-qa.md`, and `video-enhancement-report.md`. They describe historical work and are not current architecture documentation.

Ignored local virtual environments, Python caches, and generated QA artifacts going forward. Already tracked QA screenshots are retained. Existing local video deletions and unrelated page/media edits are outside this cleanup change.
