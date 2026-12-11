# Login System (Learning Demo)

A small front-end project demonstrating registration, login, and a session-style welcome page.

## Features
- Registration with basic input validation
- Password hashing with PBKDF2 and a random salt using the Web Crypto API
- Login state stored in `sessionStorage`
- Responsive layout and password visibility toggle

## Run locally
Serve this folder through HTTPS or localhost so the browser can use the Web Crypto API. Register a demo account, then log in.

## Important security note
This is a **front-end learning demo only**, not production authentication. Account data is stored in the visitor's browser and all authentication logic runs on the client, so users can inspect or modify it. A real application must authenticate on a backend, store password hashes server-side with a modern password-hashing algorithm, use secure sessions/cookies, apply rate limiting, and protect sensitive routes on the server.

The previous demo version stored plain-text passwords in local storage. The updated script removes that legacy `user` entry when it runs; create a new demo account after updating.
