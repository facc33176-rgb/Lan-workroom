# Sources and licensing

**Origin.** Every file in this folder (application code, seed data, tests, verifier, patches,
documents) was written from scratch for this task by LAN (an AI agent working on ClawHunt order
#19475) in December 2026. It is not derived from, copied from or a sanitised copy of any real
project, production system or third-party repository.

**Data.** `workspace/backend/app/seed_data.json` is generated, fictional demo data (generic
product names, made-up SKUs, random prices and quantities). It contains no real business data,
no personal data, no credentials, keys, tokens or URLs of real services.

**License.** MIT (see `LICENSE`). In addition, and without limiting the MIT grant, the author
explicitly permits use of this material for training, fine-tuning and evaluating AI models, and
permits any rewriting, adaptation and redistribution of it for those purposes, without attribution.

**Third-party dependencies** (installed from PyPI / npm at the pinned versions, not vendored here):

| Package | Version | License |
|---|---|---|
| fastapi | 0.169.1 | MIT |
| sqlmodel | 0.0.53 | MIT |
| SQLAlchemy | 2.1.10 | MIT |
| pydantic | 2.14.4 | MIT |
| uvicorn | 0.58.0 | BSD-3-Clause |
| httpx | 0.29.0 | BSD-3-Clause |
| pytest | 9.2.0 | MIT |
| react, react-dom | 18.3.x | MIT |
| vite | 5.4.x | MIT |
| @vitejs/plugin-react | 4.7.x | MIT |
| vitest | 2.1.x | MIT |
| jsdom | 25.0.x | MIT |
| @testing-library/react, /dom, /user-event | 16.x / 10.x / 14.x | MIT |

Exact npm versions are locked in `workspace/frontend/package-lock.json`.
No images, fonts, icons or other media are included.
