# Imala Architecture

Imala is a bus information and seat booking system for Woliso Bus Station, Ethiopia. It is a school project that uses demo data.

## 1. How it works now

The website and the server both exist, but **they are not connected yet**.

```
TODAY

React website (client/) ──► sample trips inside the code
                       └──► bookings saved in the browser (localStorage)

Express server (server/) ◄──► MongoDB Atlas (database "imala")
   port 4000                    trips and bookings

AFTER STEP 5

React website ──► Express server ──► MongoDB Atlas
```

### Parts

| Part | Folder or place | Job |
|---|---|---|
| Website | `client/` | What travelers see. React, TypeScript, Vite, Tailwind CSS. |
| Server | `server/` | Checks requests and reads or saves data. Node.js, Express, Mongoose. |
| Database | MongoDB Atlas | Keeps trips and bookings. |

### Website pages

| Address | Page |
|---|---|
| `/` | Home |
| `/departures` | Departure board with search and filters |
| `/book/:tripId` | Booking form |
| `/worker` | Placeholder for station workers |

### Server files

| File | Job |
|---|---|
| `src/index.ts` | Starts the server and adds the routes |
| `src/db.ts` | Connects to MongoDB. Sets public DNS servers because the local DNS refused the lookup. |
| `src/models/Trip.ts` | Shape of a trip |
| `src/models/Booking.ts` | Shape of a booking |
| `src/routes/trips.ts` | Sends trips |
| `src/routes/bookings.ts` | Saves bookings |
| `scripts/seed.ts` | Copies the website's sample trips into the database |

### Trip model

| Field | Meaning |
|---|---|
| `id` | Unique trip name, such as `trip-3` |
| `origin`, `destination` | Where the trip starts and ends |
| `departureTime`, `updatedAt` | Date and time, saved as text (ISO 8601) |
| `priceEtb` | Price per seat in birr |
| `totalSeats`, `seatsLeft` | Seat counts |
| `vehicleType` | `minibus`, `coaster` or `bus` |
| `vehicleCode`, `gate` | Vehicle number and gate |
| `status` | `scheduled`, `boarding`, `delayed`, `cancelled` or `no_service` |

### Booking model

| Field | Meaning |
|---|---|
| `code` | Booking code, such as `IM-7K3QPA` |
| `tripId` | The trip's `id` |
| `name`, `phone` | Traveler details |
| `seats` | 1 to 4 |
| `paymentStatus` | `cash_at_station` or `demo_paid` (not a real payment) |
| `createdAt` | When the booking was made |

### How a booking works on the server

1. The server checks the name, phone, seats and payment choice.
2. In one database step, it checks there are enough seats and takes them. This stops two people getting the same last seat.
3. It saves the booking with a new code.
4. If saving fails, it gives the seats back.

## 2. What is left to build

### Done
- [x] Home page, departure board and booking form
- [x] Step 1: Express server
- [x] Step 2: MongoDB Atlas connection
- [x] Step 3: trips in the database and `GET /api/trips`

### Next
- [ ] Step 4: `POST /api/bookings` (code written; test it against your database, then tick this)
- [ ] Step 5: connect React to the server
  - [ ] Load trips from `/api/trips`
  - [ ] Send bookings to `/api/bookings` and show server errors
  - [ ] Change the port in `client/.env.example` from 5000 to **4000**
  - [ ] Allow the website to call the server (Vite proxy or CORS)
- [ ] Step 6: worker login and dashboard (see bookings, update trips)
- [ ] Step 7: destination search box, date filter, README
- [ ] Step 8: Amharic and Afaan Oromo, checked by native speakers

### Before real people use it
- [ ] Limit repeated requests, so nobody can book all the seats with fake details
- [ ] Protect worker pages and traveler details with a login
- [ ] Add booking cancel and expiry, which return the seats
- [ ] Replace sample trips with real station data and dates

### Deployment
- [ ] Choose hosting with a free plan for the website and server (check the current limits)
- [ ] Add `MONGODB_URI` in the host's secret settings
- [ ] Allow the host to reach Atlas in the IP access list

### Later, outside the school demo
- [ ] Telebirr and CBE Birr payment
- [ ] SMS booking messages (may cost money)

## 3. API and keys guide

### Current endpoints

Base address on your computer: `http://localhost:4000`

| Method and path | Job | Replies |
|---|---|---|
| `GET /api/health` | Is the server running and the database connected? | `200` |
| `GET /api/trips` | All trips, earliest first | `200` |
| `POST /api/bookings` | Make a booking | `201` booked, `400` wrong details, `409` not enough seats or trip not running |

Example body for `POST /api/bookings`:

```json
{
  "tripId": "trip-3",
  "name": "Test Traveler",
  "phone": "0912345678",
  "seats": 2,
  "paymentStatus": "cash_at_station"
}
```

There is no login yet.

### Do we need external API keys?

**No.** The project uses no payment, SMS or map API. The only secret is `MONGODB_URI`, the database connection string, which contains your database password.

### Get the MongoDB connection string

1. Sign in to MongoDB Atlas and open your cluster.
2. Press **Connect**, then **Drivers**.
3. Copy the string that starts with `mongodb+srv://`.
4. Put your database password in place of `<db_password>`, and add the database name `imala` after `.net/`.

### Change (rotate) the database password

Do this if the password was shared, sent in a zip file or pushed to GitHub.

1. In Atlas, open **Database Access**.
2. Edit your database user and choose **Edit Password**.
3. Generate a new password and save the change.
4. Update `server/.env` with the new password.
5. Stop the server (Ctrl+C) and run `npm run dev` again.
6. Check that `/api/health` shows `"database":"connected"`.
7. After deployment, update the host's secret settings too.

### Future payment or SMS keys

1. Choose a provider and read its official documents, costs and rules.
2. Register. Payment providers normally require a merchant account.
3. Ask for test (sandbox) keys first, if the provider has them.
4. Create the key in the provider's dashboard, or request it from the provider.
5. Put it in `server/.env`, and use it only in server code.
6. To rotate: create a new key, update `.env`, restart, test, then cancel the old key.

### Store secrets safely

`server/.env`:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@CLUSTER/imala
```

- `server/.gitignore` must contain `.env`.
- Check from the `server` folder: `git check-ignore .env` should print `.env`.
- Commit a `server/.env.example` with fake values only.
- **Never put a secret in `client/`.** Anything starting with `VITE_` can be read by anyone who opens the website.
- Do not send `.env` in chat, screenshots or zip files.
- If a secret reaches GitHub, **change it at once**. Deleting the file is not enough, because Git keeps history.