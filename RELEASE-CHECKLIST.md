# Release gate — do not publish until complete

- [ ] Build locally on Windows with the pinned Electron 45.6.0 and electron-builder 26.18.1. Commit the generated package-lock.json to the private source repository after review.
- [ ] Inspect dist/npm-audit.json (including build dependencies); resolve or document vulnerabilities, especially high/critical; do not blindly use npm audit fix --force.
- [ ] Verify FreePats archive contents, exact license notices, sources and recorded bank; no fallback SoundFont in the package.
- [ ] Test fresh launch, repeat launch, offline mode, microphone/DI, low bass notes, all modules, eight locales, saved settings, PNG export and watermark on Windows.
- [ ] Confirm EXE icon and Windows file properties; unsigned executable must be disclosed. Consider Authenticode signing before wider distribution.
- [ ] Check packaged Electron/Chromium licenses and applicable launcher notices; publish appropriate notices alongside the binary.
- [ ] Confirm original-code and binary-use license with owner; review brand availability in TMview/WIPO; do not claim registered trademark before registration.
- [ ] Run malware scan on the final binary and verify SHA256SUMS.txt.
- [ ] Publish only the tested binary and checksum via a GitHub Release tagged v1.0.0; if publishing source, separately approve the source license and remove secrets/caches.
