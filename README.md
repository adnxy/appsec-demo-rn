# Ledgerly — intentionally vulnerable demo app

**This repository is a deliberately insecure React Native (Expo) app.** It exists
so you can see exactly what [AppSec](https://appsec.sh) posts on a real pull
request — every scan, finding, and PR comment in this repo is genuine and public.

Do **not** copy patterns from this codebase into a real application.

## What's seeded

The open pull requests introduce, on purpose:

| Issue | Where |
| --- | --- |
| Hardcoded live Stripe secret key | `src/config/payments.ts` |
| Auth token persisted unencrypted in AsyncStorage | `src/lib/session.ts` |
| App Transport Security disabled (`NSAllowsArbitraryLoads`) | `app.json` |
| Exported Android activity without a permission guard | `android/app/src/main/AndroidManifest.xml` |
| Known-malicious typosquat dependency (`crossenv`) | `package.json` |

The Stripe key is fake. The `crossenv` package is a documented 2017 npm
typosquat that was removed from the registry — it is referenced only so the
supply-chain scanner has something real to flag.

## ⚠️ Do not install dependencies

`package.json` intentionally references a known-malicious package name.
`npm install` / `yarn` will fail (the package no longer exists on npm), and you
shouldn't run it anyway. This repo is for reading, not running.

## Browse the scan history

Every pull request in this repo was scanned by AppSec. Open any PR to see the
inline findings and the summary comment the bot posts.

## License

MIT — seeded vulnerabilities and all.
