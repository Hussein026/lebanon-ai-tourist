# Sprint Review and Retrospective Notes - LebanonAI

## 1. Demo script (about 10 minutes)

Before the lab: start Ollama, the backend (port 8001) and the frontend (port 5173), or docker compose up -d. Ask one question in the chat first, so the AI model is warm.

1. Home page: the numbers are live (6 hotels, 8 restaurants, 34 places, 10 activities).
2. Register a new user as a student. Try a weak password to show the check, then a good one.
3. Hotels page: search and filter. Open a listing, show the rating.
4. Map: 58 pins, click one.
5. AI chat: ask "Tell me about Jeita Grotto", then "Cheap places for a student", then "What is the weather in Beirut tomorrow?" (the AI must say it has no information).
6. Voice guide on one of the 10 places that have audio.
7. Booking: send a request as tourist_b, open My Bookings (status pending).
8. Offers and For You as student_c (offers are SAMPLE offers).
9. Dashboard: tourist_b sees Access denied. Log in as ministry_user and show the numbers and users per segment.
10. Admin site: add a test hotel and delete it.
11. GitHub: Pull requests tab (merged pull requests), branches, README with the diagram, docs folder.
12. Terminal: cd backend, python manage.py test (31 tests, OK).

## 2. What to say honestly

- Everything marked Done was tested by the team. The AI answers were marked by the team, not by an independent tester.
- All commits and pull requests were made from one account (Hussein026). The first four phases went straight into develop without branches. From the dashboard work on, each change has its own branch and pull request.
- Removed from scope: photo recognition (FR-14), PostgreSQL, Cloudinary, public online address, online payment, mobile app. This also drops AC-11, NFR-05 and NFR-09. The technical offer v1.1 deviations D1 to D5 also apply.
- Not done: Arabic and French interface (FR-16).
- Docker runs the backend and the frontend. Ollama runs on the laptop, not in a container.
- Data limits: a phone number exists for only 10 of 58 listings. Some photos come from web sources that are not cleared for reuse. Accessibility data exists for 3 hotels. Offers are SAMPLE offers. Fees and opening hours are not verified.
- The old .env file is still in the Git history. The secret key was replaced.
- Not tested: a fresh clone from zero, the optional Ollama container, the Docker command that makes the Ministry user.

## 3. Retrospective

What went well:
- The AI answers only from stored data and says it has no information otherwise. The 20-question test found 3 bugs, and they were fixed.
- Security checks were added: secret key in .env, input validation, a role lock on the dashboard.
- 31 automatic tests protect the critical parts.
- Every change after phase 4 went through a branch and a pull request.

What went badly:
- The work was not shared. One person made every commit.
- Early work had no branches and no pull requests.
- Listing data was collected late, and some of it is not verified.
- Docker and the documentation were left to the end.
- A secret key and a database file were committed to Git at the start.

What we change next:
- Split the work by feature branch, with a second person reviewing each pull request.
- Write tests and documentation together with each feature.
- Verify listing data and photo rights before using them.
- Add Arabic and French labels.
- Test a fresh clone before every release.