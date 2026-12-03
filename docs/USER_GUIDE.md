# LebanonAI User Guide

Open the site at http://localhost:5173 (see README.md to start it). The admin site is at http://localhost:8001/admin/.

## 1. Account

- **Register** (/register): choose a user group (tourist, student or retired). Students can add university details. Retired users can add health details. Health details are private and are never sent to the AI. The site refuses a bad email, a weak password and a username shorter than 3 characters.
- **Login** (/login): after login the menu shows your name and a Logout button.
- Guests can browse listings, the map, routes and the chat. A booking, a review and My Bookings need a login.

## 2. Browse listings

- **Hotels** (/hotels), **Restaurants** (/restaurants), **Places** (/places), **Activities** (/activities): each page has search and filters. Each listing shows a name, a description, a location, a price and a photo.
- Retired users also see an accessibility filter (wheelchair accessible or partly accessible). Accessibility data exists for 3 hotels only. For the others it says not listed.
- **Voice guide**: some places have an audio description you can play. It exists for 10 places only.
- **Reviews**: logged-in users can give a rating from 1 to 5 and a comment. The average rating shows on the listing.

## 3. Map

- **Map** (/map): all 58 listings as pins. Use the buttons All, Hotels, Restaurants, Places and Activities to filter. Click a pin to see its name, type and area.

## 4. Hiking routes

- **Hiking** (/routes): hiking routes with distance and a line on the map.

## 5. AI chat

- **AI Chat** (/chat): ask about hotels, restaurants, places, activities, offers and hiking routes. The AI answers only from the stored listings. If the data has no answer, it says it has no information.
- English only. It shows up to 5 results per answer.
- The first answer after starting Ollama can take about 30 seconds. Later answers take about 3 to 15 seconds.
- Example questions: "Tell me about Jeita Grotto", "List the hotels in Beirut", "Cheap places for a student", "What is the phone number of Four Seasons Hotel Beirut".

## 6. Offers and recommendations

- **Offers** (/offers): offers for your user group and offers for everyone, with validity dates. All offers are SAMPLE offers for the demo. They are not real discounts.
- **For You** (/for-you): top picks for your group. Students see budget-friendly items. Retired users see accessible places first.

## 7. Bookings

- On a listing, send a booking request. It is saved with the status pending, and WhatsApp opens with a prepared message. Only 10 of 58 listings have a phone number. The others cannot open WhatsApp.
- The site checks the number of guests (1 to 50), the phone number and the dates (check-out after check-in).
- **My Bookings** (/my-bookings): shows only your own bookings.

## 8. Ministry dashboard

- **Dashboard** (/dashboard): only for users in the ministry group (and administrators). It shows totals, bookings by type, users per segment, monthly bookings and the top booked items. On the Bookings tab the Ministry can confirm or cancel a booking.
- Other users see Access denied.

## 9. Administrator

- Open http://localhost:8001/admin/ with an administrator account. You can add, edit and delete hotels, restaurants, places and activities. The list pages allow quick edits of phone, accessibility and image link.

## 10. Demo accounts (local demo only)

- tourist_b (tourist), student_c (student), retired_a (retired), ministry_user (Ministry).
- The password is given to the professor in the lab. Administrator accounts are made with createsuperuser.

## 11. Not available

Arabic and French interface, photo recognition, online payment, a mobile app, a public online address.