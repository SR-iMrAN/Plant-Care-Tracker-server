# 🌿 Plant Care Tracker – Server (Express API)

**Live URL:**  
Vercel: [https://plant-care-tracker-server-opal.vercel.app/](https://plant-care-tracker-server-opal.vercel.app/)

## Project Purpose

This is the backend server for the Plant Care Tracker web application. It provides a secure REST API to handle plant data operations including adding, updating, deleting, and retrieving plants. The server also handles JWT-based authentication to protect sensitive routes and user data.

## Key Features

- RESTful API using Express.js
- MongoDB database integration
- JWT authentication for private endpoints
- Environment variables to protect sensitive keys
- CORS enabled for frontend communication
- User-specific plant filtering via email
- Deployed on Vercel for fast global access

## API Endpoints

- `POST /jwt` – Generate access token for user
- `GET /plants` – Get all plant records
- `GET /plants/:id` – Get a single plant by ID
- `GET /myplants?email=` – Filter plants by user email
- `POST /plants` – Add a new plant (requires token)
- `PUT /plants/:id` – Update plant info
- `DELETE /plants/:id` – Remove a plant

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- JSON Web Token (JWT)
- CORS
- dotenv

## Hosting & Deployment

The backend is deployed on Vercel:  
[https://plant-care-tracker-server-opal.vercel.app/](https://plant-care-tracker-server-opal.vercel.app/)

## Environment Variables (`.env`)

## Notes

- API is secured using JWT and user email-based filtering
- No dummy text or default alerts – all feedback is clean and professional
- Clean and modular code with separated routes and middleware
- Server-side validation ensured for required fields

---

    

/***
 *     _    _____              _         __                     ___            _ 
 *    | |  /__   \   /\  /\   /_\     /\ \ \   /\ /\   /\_/\   /___\  /\ /\   | |
 *    | |    / /\/  / /_/ /  //_\\   /  \/ /  / //_/   \_ _/  //  // / / \ \  | |
 *    | |   / /    / __  /  /  _  \ / /\  /  / __ \     / \  / \_//  \ \_/ /  | |
 *    | |   \/     \/ /_/   \_/ \_/ \_\ \/   \/  \/     \_/  \___/    \___/   | |
 *    |_|                                                                     |_|
 */
