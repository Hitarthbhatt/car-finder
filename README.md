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
| Simple explanations behind the "i" buttons, and their example photos | `src/data/featureHelp.ts`, `src/data/featurePhotos.ts` |
| Key facts (power, mileage, size, tyres, screen) and 6 more features | `src/data/specs.ts` |
| RPM, driven wheels, traction control, brakes, turning radius, suspension | `src/data/driving.ts` |
| Simple explanations for Key facts | `src/data/factHelp.ts` |
| Crash test stars, adult and child | `src/data/safety.ts` |
| State tax, BH tax, insurance estimate | `src/lib/pricing.ts` |
| Score and best variant | `src/lib/match.ts` |

## Good to know

- Prices and features were typed in from published guides on 22 December 2026. They do not update by themselves.
- Key facts come from Autocar India's page for each variant. "Not confirmed" means the page did not say, or gave a number that cannot be right.
- On 23 Dec 2026 every value was compared with CarWale and CarDekho. Values that both of them showed as wrong were corrected, and the company brochure decided when it was available. Values where the two sites disagreed were settled the same way. Where no brochure gave an answer, the old value stayed.
- Driven wheels and traction control were compared with CarWale, because Autocar India's page often said "No" for traction control on cars that have it. RPM comes from Autocar India, with a few corrections from the check above.
- Rajasthan tax is 9% up to 1200 cc and 10% above, plus a 12.5% surcharge on that tax and ₹2,500 green tax. Electric cars pay no road tax there.
- Insurance (4.2%) and other fees (₹15,000) are estimates.
- A grey dash means the source did not say if the car has the feature. It does not count in the score.
- Safety stars come from Bharat NCAP, or Global NCAP when Bharat NCAP has not tested the car. "Not crash tested" means no published result for the current car.
- A "Similar car" tag means no photo of that car was found yet, so a related car is shown.
- Photos must show the current shape of a car. A car with no such photo says "No photo yet" and links to the company's website.
- Photos load live from other websites, so they need internet. No copies are kept here.
- Most photos are free ones from Wikimedia Commons. Keep the photographer credit under each photo.
- 13 cars have no free photo of the current shape, so they show the car company's own picture, loaded from its website. Those pictures belong to the companies. If a company asks, delete that car's `url` photos from the car file. A picture can also stop loading if the company moves it.
- Car makers block their websites from being shown inside another page, so the app links to them instead.
- Your choices are saved only in your own browser, so each phone or laptop keeps its own.
- Every push to `main` updates the live site. Tests do not run on GitHub, so run `npm test` before you push.
- This project is not linked to any car company. Check the price and features with a dealer before you buy.
