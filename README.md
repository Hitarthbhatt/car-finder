# Car finder

**Open it: https://hitarthbhatt.github.io/car-finder/**

A dashboard that tells you if a car fits you: features you care about, on-road price, and budget.
It covers automatic cars in India up to ₹20 lakh ex-showroom: petrol, CNG, strong hybrid and electric. No diesel.

## Run it

```bash
npm install
npm run dev     # http://localhost:5180
npm test
npm run build
```

## Where things are

| What | File |
| --- | --- |
| Cars, variants, prices, features | `src/data/cars.ts`, `src/data/moreCars.ts` |
| Feature names and starting importance | `src/data/features.ts` |
| Key facts (power, mileage, size, tyres, screen) and 6 more features | `src/data/specs.ts` |
| Crash test stars, adult and child | `src/data/safety.ts` |
| State tax, BH tax, insurance estimate | `src/lib/pricing.ts` |
| Score and best variant | `src/lib/match.ts` |

## Good to know

- Prices and features were typed in from published guides on 22 December 2026. They do not update by themselves.
- Key facts come from Autocar India's page for each variant. "Not confirmed" means the page did not say, or gave a number that cannot be right.
- Rajasthan tax is 9% up to 1200 cc and 10% above, plus a 12.5% surcharge on that tax and ₹2,500 green tax. Electric cars pay no road tax there.
- Insurance (4.2%) and other fees (₹15,000) are estimates.
- A grey dash means the source did not say if the car has the feature. It does not count in the score.
- Safety stars come from Bharat NCAP, or Global NCAP when Bharat NCAP has not tested the car. "Not crash tested" means no published result for the current car.
- A "Similar car" tag means no free photo of that car exists yet, so a related car is shown.
- Photos must show the current shape of a car. A car with no such free photo shows a YouTube video of the current car instead, with the channel's name.
- Photos load live from Wikimedia Commons, so they need internet. Keep the photographer credit under each photo.
- Car makers block their websites from being shown inside another page, so the app links to them instead.
- Your choices are saved only in your own browser, so each phone or laptop keeps its own.
- Every push to `main` updates the live site. Tests do not run on GitHub, so run `npm test` before you push.
- This project is not linked to any car company. Check the price and features with a dealer before you buy.
