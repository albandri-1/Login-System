# Login System — Front-End Learning Demo

A browser-based registration and login demo built with **HTML, CSS, and JavaScript**. This project explores form validation, password handling, and session-style user flows.

## Features
- User registration with basic input validation.
- Password hashing with PBKDF2 and a random salt through the Web Crypto API.
- Login state stored in `sessionStorage`.
- Password visibility toggle.
- Responsive interface.

## Technologies
- HTML5
- CSS3
- JavaScript
- Web Crypto API
- sessionStorage

## Run Locally
Serve the project through HTTPS or localhost so the Web Crypto API is available. Register a demo account, then log in.

## Security Scope
**This is a front-end learning demo, not production authentication.** Authentication logic runs in the browser and can be inspected or modified by visitors. A production system must validate identity on a trusted backend, store password hashes server-side, use secure session cookies, enforce rate limits, and protect server-side routes.

The earlier demo stored plain-text passwords in local storage. The current script removes that legacy entry when it runs; create a new demo account after updating.

[Back to my portfolio](https://github.com/albandri-1/my-profile)
