# 24T Oslo Rørservice — independent preview

Nine-page Norwegian T0 website built from verified public source material. This is an independent design concept, not the official business website. Telephone/email and the clearly identified link to the existing contact page are real external actions. There is no new form, chat, upload or backend. Preview stays noindex.

`pnpm install`, `pnpm changelog`, `pnpm build`. Start a static preview with `node scripts/serve-static.mjs apps/web/out 3010`; documentation with `node scripts/serve-static.mjs apps/docs/out 3012 /docs`. Build configuration defaults to local paths; GitHub Actions sets the repository basePath. Lighthouse comparison is recorded in the Site Studio research folder. Storybook/tests/lint/coverage are off.

Theme tokens and motion rationale are in design-assets; source asset provenance and unknown republication rights are explicitly recorded in media-provenance.json. Inter is self-hosted under its included font license. GitHub Pages publishes the code publicly on the personal account. Firebase is reserved for a separately requested final release.
