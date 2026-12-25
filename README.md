# Gunkhaz Finance, web app (public build)

This public repository holds only the finished web app files, published with GitHub Pages.
It never holds financial data, passwords or keys. The data lives in Firebase (Cloud Firestore)
behind Google sign-in and security rules that allow only the owner's account.

The source code is in a separate private repository. To move to another host later, upload
these same files there and add the new address in Firebase > Authentication > Settings >
Authorized domains.

Files (1 Dec 2026):
- index.html: the app (built from the private repo with tools/web.py, no data inside)
- firebase-loader.js, firebase-config.js: Firebase sign-in and database connection
- vendor/firebase: Firebase SDK 10.12.2 (Apache-2.0), self-hosted
- vendor/jspdf: jsPDF 2.5.1 and jsPDF-AutoTable 3.8.2 (MIT), for PDF reports
- check.html: the first sign-in check page

## What changed
See **[CHANGELOG.md](CHANGELOG.md)**: each version of the live site and what it changed, newest first, with the commit to roll back to.
