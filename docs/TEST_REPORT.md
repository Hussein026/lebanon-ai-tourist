# Test Report - LebanonAI

## 1. Automatic unit tests

Command: cd backend, then python manage.py test. Result: 31 tests, all OK (last run on this branch).

| Area | What is tested |
|---|---|
| Register | good account, bad email, weak password, short username, wrong segment, duplicate username |
| Login and profile | good login, wrong password gives 401, profile needs login, profile returns own data |
| Dashboard role | guest 401, normal user 403, Ministry 200 with users per segment, administrator 200, normal user cannot change a booking status, Ministry can |
| Bookings | guest cannot book, new booking is pending, user cannot set own status, 0 guests refused, check-out before check-in refused, bad phone refused, user sees only own bookings |
| Chat | empty message refused, internal word hidden, no-information answer detected, stop words ignored, AI down gives a safe message, AI answer returned |
| Recommendations and offers | guest gets the default tourist list, guest gets an offer list |

## 2. AI test: 20 questions

Script: backend/run_ai_questions.py. Full answers: docs/AI_TEST_REPORT.md.

- Result: 20 of 20 marked correct by the team after reading each answer (requirement: 16).
- 12 questions had an automatic check, and all 12 passed. The other 8 were read by a person.
- The first run gave 17 of 20. Three bugs were fixed (Cedars Ski Resort not found, "cheap" questions, phone numbers missing from the facts). The questions were then run again.
- The marks were given by the team that built the system, not by an independent tester.
- Weak points: a list shows at most 5 items. Answer 18 is cut short at the length limit and took 22 seconds.
- Speed: 0.2 to 22 seconds per answer. Ollama runs on CPU only.

## 3. Manual tests done by the team

- Dashboard in the browser: tourist sees Access denied, Ministry sees the numbers.
- Admin site: edit, add and delete a hotel.
- Register in the browser: a weak password shows an error message.
- Map shows all listings and a pin opens its details.
- Docker: backend and frontend start with docker compose and the AI chat answers.
- Home page shows live counts.
- A normal booking in the browser as tourist_b (Four Seasons Hotel Beirut, 2 guests): saved as pending and shown in My Bookings, after the input checks were added.

## 4. Not tested

- Starting the project from a fresh clone, from zero.
- The Docker command that makes the Ministry user (README step).
- The optional Ollama container (docker compose --profile ollama).
- The architecture diagram on the GitHub page.
- Photo copyright, listing facts (fees, hours) and the WhatsApp numbers were not verified against official sources.
- No load test, no test on a second computer, no independent user test.

## 5. Known limits

See the Known limits section in README.md.