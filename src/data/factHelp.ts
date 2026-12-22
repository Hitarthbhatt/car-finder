import type { Help } from './featureHelp'

/** Simple explanations for the numbers in Key facts. Shown by the "i" button. */
export const FACT_HELP = {
  power: {
    what: 'How strong the engine is. More power helps the car go fast and overtake. RPM is how many times the engine turns in one minute. The number here is when the engine is strongest.',
    example: '“83 hp at 5,700 rpm” means you get all 83 hp only when the engine spins fast, for example when you press the pedal hard to overtake a truck.',
  },
  torque: {
    what: 'The pulling force of the engine. It is what pushes you back in the seat when the car starts to move. RPM is how fast the engine must turn to pull its best.',
    example: 'Full pull from 1,500 rpm feels easy in city traffic and on hills. If it comes only at 4,500 rpm, you must press the pedal harder.',
  },
  powerElectric: {
    what: 'How strong the motor is. More power helps the car go fast and overtake. There is no RPM here, because our source does not give one for electric cars.',
    example: '100 hp is enough for the city and normal highway driving. 150 hp or more makes overtaking easy, even with a full car.',
  },
  torqueElectric: {
    what: 'The pulling force of the motor. An electric motor pulls strongly from the moment you start moving.',
    example: 'When the signal turns green, an electric car moves ahead quickly and smoothly, without waiting for an engine to speed up.',
  },
  claimed: {
    what: 'How far the car goes on one litre of fuel, or one kilo of CNG, in a test done in a lab. Real roads give you less.',
    example: 'If the company says 20 km/l, expect about 10 to 12 in city traffic and about 16 on the highway.',
  },
  claimedRange: {
    what: 'How far the car goes on a full battery in a test done in a lab. Real roads give you less.',
    example: 'If the company says 400 km, plan for about 280 to 320 km, and less with the AC on or at high speed.',
  },
  city: {
    what: 'What Autocar India measured when they drove the car in real city traffic.',
    example: 'If you mostly drive to the office in traffic, look at this number, not at the company claim.',
  },
  highway: {
    what: 'What Autocar India measured when they drove the car on a real highway.',
    example: 'If you often drive between cities, this number is closest to what you will get.',
  },
  boot: {
    what: 'How much luggage fits in the back of the car.',
    example: 'About 250 litres holds one big suitcase and a small bag. About 400 litres holds the bags of a family of four for a few days.',
  },
  clearance: {
    what: 'The gap between the road and the lowest part of the car.',
    example: 'With 180 mm or more, the bottom of the car rarely touches big speed breakers or broken roads.',
  },
  length: {
    what: 'How long the car is from front to back. In India, small cars are shorter than 4,000 mm, because the tax on them is lower.',
    example: 'A 3,800 mm car fits in small parking spots. A 4,400 mm car gives more space inside but needs a longer spot.',
  },
  width: {
    what: 'How wide the car is. This usually does not count the side mirrors.',
    example: 'A wider car has more shoulder room for three people in the back. A narrow one is easier in tight lanes.',
  },
  wheelbase: {
    what: 'The distance between the front wheels and the back wheels.',
    example: 'A longer wheelbase usually means more leg room in the back and a calmer ride on the highway.',
  },
  tyre: {
    what: 'In 195/55 R16, 195 is the width of the tyre in mm. 55 is how tall its side is, as a percent of the width. R16 means it fits a 16 inch wheel.',
    example: 'A taller side, such as 65, feels softer over potholes. Show this number at the shop when you buy a new tyre.',
  },
  screen: {
    what: 'The size of the touchscreen, measured from corner to corner like a phone or a TV.',
    example: '8 inches is enough for maps and music. 10 inches or more makes maps easier to read while driving.',
  },
  wheels: {
    what: 'Which wheels push the car. Front is the most common and is good for normal roads. Rear is often used in strong SUVs. All four give the best grip.',
    example: 'For city and highway, front wheels are fine. For mud, sand, snow or steep hill tracks, all four wheels help you not to get stuck.',
  },
  traction: {
    what: 'It stops the wheels from spinning in one place when the road is slippery. The car cuts the power or brakes the wheel that slips.',
    example: 'You start from a wet or muddy spot. Without it the wheels can spin and the car does not move. With it the tyres grip again.',
  },
  frontBrakes: {
    what: 'The front brakes do most of the stopping. Disc brakes press on an open metal plate. They stop well and cool down fast.',
    example: 'Coming down a long hill you brake again and again. Disc brakes stay strong for longer.',
  },
  rearBrakes: {
    what: 'Drum brakes sit inside a closed case. They cost less and work fine for normal driving. Disc brakes stop better when they are hot or wet.',
    example: 'Many smaller cars have drum brakes at the back, and that is fine for the city. If you drive fast on highways or in hills, discs on all wheels are better.',
  },
  turning: {
    what: 'How much space the car needs to turn around. A smaller number means it turns in a tighter space.',
    example: 'A car with 4.8 m can often make a U-turn in one go. A car with 5.8 m may need to stop and reverse once.',
  },
  suspension: {
    what: 'The parts that soak up bumps at the back wheels. “Torsion beam” joins the two wheels with one bar. “Independent” lets each wheel move alone. “Solid axle” is the toughest. “Multi-link” uses several rods to hold the wheels.',
    example: 'A torsion beam is simple, cheap to repair and used in most cars here. Independent is usually smoother when only one wheel hits a pothole.',
  },
} satisfies Record<string, Help>

export type FactId = keyof typeof FACT_HELP
