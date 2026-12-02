# FRETV4R

**Guitar & Bass Toolkit** · One app. Every string.

Designed & developed by **0x1NGV4R**.

Free and open-source software · GPL-3.0-only.

A focused, offline Windows toolkit for exploring the fretboard, playing scales and chords, tuning guitar or bass, and practicing with a metronome.

## Features

- 102 scale entries and 108 chord-type entries, with international names and interval formulas.
- 6–9-string guitar and 4–7-string bass; 236 named tuning entries (including aliases), plus custom tunings.
- Interactive fretboard, scale boxes, overlays, note playback and highlighting.
- Chord diagrams with fingering, barre and muted/open strings, arpeggios and harmonization.
- Microphone/reference tuner, metronome, favorites, left-handed view and PNG export.
- Eight selectable languages and an offline Quick Guide.

## Windows

The portable x64 release is intended to run without installation, an external browser or Node.js. Download the EXE from Releases once a verified release exists. The executable is unsigned; Windows may display a SmartScreen warning. Do not bypass warnings for downloads from untrusted sources. Check the SHA-256 checksum against the official release.

## Status

Release candidate for private testing. The new dependency versions, actual recorded sound bank, Windows package, security audit and licensing review must be verified before publishing. See RELEASE-CHECKLIST.md. No public release has been created yet.

## Build locally

Extract into a new directory. Install Node.js LTS (22.12+ recommended), run BUILD-WINDOWS.bat and review the logs. The script downloads the pinned build dependencies and recorded FreePats samples, validates the bank, runs tests, builds the portable EXE and writes a checksum and npm audit report in dist/. Internet is needed for building, not for normal use. No automatic publication.

## Credits and privacy

See COPYRIGHT.md, THIRD-PARTY-NOTICES.md and PRIVACY.md. Copyright © 2026 0x1NGV4R. No registered trademark is claimed. Original application code is licensed under GPL-3.0-only. See LICENSE and TRADEMARK.md. Third-party recordings and components retain their original licenses.
