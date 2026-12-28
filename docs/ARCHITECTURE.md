# Imala architecture

## Now: school demo
- React frontend only, with sample trip data.
- Bookings are saved in the traveler's browser. The station does not receive them.
- Payment is a mock. No money, payment APIs or merchant accounts.

| Payment status    | Meaning                                  |
| ----------------- | ---------------------------------------- |
| `cash_at_station` | Traveler pays cash at the station        |
| `demo_paid`       | Simulated payment, not a real payment    |

## Next: backend
- Node.js + Express + MongoDB Atlas (free tier).
- The server creates booking codes and reduces seats left.
- Station workers see and manage bookings.

## Later: real online payment
Telebirr and CBE Birr integration comes only after the backend works.
- Needs a merchant account with each provider.
- Secret keys stay on the server, never in the frontend.
- The server marks a booking as paid only after the provider confirms it.
- `demo_paid` must never count as a real payment.