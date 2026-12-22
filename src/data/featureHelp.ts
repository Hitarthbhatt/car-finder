import type { FeatureId } from './features'

export interface FeatureHelp {
  /** What it is, in everyday words. */
  what: string
  /** A moment when it helps, or what happens without it. */
  example: string
}

/** Simple explanations for people who know nothing about cars. Shown by the "i" button. */
export const FEATURE_HELP: Record<FeatureId, FeatureHelp> = {
  air: {
    what: 'Airbags are cushions hidden inside the car. In a crash they fill with air in a blink, so your head and chest hit something soft.',
    example: 'With 6 airbags, two protect the people in front, two protect the front seats from the side, and two long ones cover the side windows for front and back seats.',
  },
  esc: {
    what: 'A computer that notices when the car starts to slide, and brakes single wheels to bring it back in line.',
    example: 'A dog runs onto a wet road and you turn the steering suddenly. The car follows your turn instead of spinning.',
  },
  tpms: {
    what: 'A light or a message on the dashboard that tells you when a tyre is losing air.',
    example: 'You pick up a nail on the highway. The car warns you early, so you can stop at a repair shop before the tyre is flat.',
  },
  defog: {
    what: 'Thin heating lines on the back glass. Press a button and they clear the mist.',
    example: 'On a rainy or cold morning the back glass turns white. This makes it clear again in a few minutes.',
  },
  wiper: {
    what: 'A small wiper on the back glass, like the ones in front.',
    example: 'In rain or on a dusty road, one press cleans the back glass so you can see the traffic behind you.',
  },
  head: {
    what: 'Head cushions on the back seat that you can move up or down.',
    example: 'If someone hits your car from behind, a headrest at the right height stops a tall passenger’s neck from snapping back.',
  },
  adas: {
    what: 'Cameras or radar watch the road and help you drive. The car can warn you, brake by itself, or gently steer back into the lane.',
    example: 'The car in front stops suddenly and you react late. Your car starts braking for you. You must still pay attention all the time.',
  },
  blind: {
    what: 'There is an area beside your car that the mirrors do not show. This feature shows it on a screen, or warns you when a vehicle is there.',
    example: 'You want to change lanes and a bike is right beside your back door. The car warns you before you move.',
  },
  cam: {
    what: 'A camera at the back. When you put the car in reverse, the screen shows what is behind you.',
    example: 'You can see a low wall, a pole or a child behind the car, which the mirrors may miss.',
  },
  psen: {
    what: 'Small sensors in the back bumper that beep when you get close to something.',
    example: 'While reversing, the beeps get faster as you get closer to a wall. When the beep does not stop, you should stop.',
  },
  c360: {
    what: 'Four cameras work together to show your car from above, as if a drone was looking down at it.',
    example: 'In a tight basement parking spot you can see how far the pillars are on every side.',
  },
  front: {
    what: 'Small sensors in the front bumper that beep when the front gets close to something.',
    example: 'You move forward into a parking spot and cannot see where the front ends. The beeps tell you when to stop.',
  },
  cruise: {
    what: 'You set a speed and the car holds it, so you can take your foot off the accelerator.',
    example: 'On an empty highway you set 80 km/h and rest your foot. Touching the brake switches it off.',
  },
  epb: {
    what: 'A small button does the job of the hand brake lever, which holds the car still when it is parked.',
    example: 'You press or pull a button instead of pulling a heavy lever. It also leaves more space between the front seats.',
  },
  paddle: {
    what: 'Two small levers behind the steering wheel. One picks a higher gear, the other a lower gear.',
    example: 'You want to overtake quickly or slow down on a hill road, and you change gear without taking your hands off the wheel. The car also changes gears on its own.',
  },
  modes: {
    what: 'A button that changes how the car behaves. Eco saves fuel, Normal is for every day, and Sport feels quicker.',
    example: 'Use Eco in city traffic and Sport when you want to overtake on the highway.',
  },
  hill: {
    what: 'On a slope, the car holds its brakes for a moment while your foot moves from the brake to the accelerator.',
    example: 'You stop on a flyover with a car close behind you. When you start again, your car does not roll back into it.',
  },
  descent: {
    what: 'On a steep way down, the car brakes by itself and keeps a slow, steady speed. You only steer.',
    example: 'You are coming down a steep hill road with loose stones. The car goes down slowly without you pressing the brake again and again.',
  },
  clim: {
    what: 'You choose a temperature, and the AC works out the fan speed and cooling by itself.',
    example: 'You set 23 degrees once. With a normal AC you keep turning knobs whenever it feels too hot or too cold.',
  },
  dual: {
    what: 'The left and right front seats can each have their own temperature.',
    example: 'The driver wants 20 degrees and the passenger feels cold. The passenger sets 25 on their side.',
  },
  rac: {
    what: 'AC openings for the people on the back seat, usually between the two front seats.',
    example: 'On a hot afternoon the back seat gets cool air directly, instead of waiting for it to come from the front.',
  },
  hseat: {
    what: 'A lever or knob that moves the driver seat up and down.',
    example: 'A shorter driver raises the seat to see the road better. A taller driver lowers it to get more head room.',
  },
  farm: {
    what: 'A soft pad between the two front seats where you can rest your elbow. It often has storage inside.',
    example: 'On a long highway drive in an automatic car, your left arm has a place to rest.',
  },
  leather: {
    what: 'Seats covered in leather, or in a man-made material that looks like leather, instead of cloth.',
    example: 'If a drink spills, you wipe it off. Cloth soaks it up. Leather gets hotter when the car stands in the sun.',
  },
  vent: {
    what: 'Small fans inside the front seats move air through tiny holes in the seat cover.',
    example: 'In summer your back does not get sweaty, even on a long drive.',
  },
  pseat: {
    what: 'Buttons move the driver seat forward, back, up and down with a motor, instead of levers.',
    example: 'You can make small changes easily until the seat feels right.',
  },
  push: {
    what: 'You start and stop the car with a button. The key stays in your pocket or bag.',
    example: 'You sit down, press the brake, press the button and drive. You never search for the key.',
  },
  emir: {
    what: 'A small switch near the driver moves the glass of both side mirrors.',
    example: 'Someone else drove your car. You set both mirrors again without reaching across to the other side.',
  },
  fold: {
    what: 'The side mirrors fold in against the car with a button, or when you lock it.',
    example: 'You park in a narrow lane. The mirrors fold in, so passing bikes do not hit them.',
  },
  dim: {
    what: 'The mirror inside the car turns darker by itself when a bright light hits it from behind.',
    example: 'At night a truck behind you uses its high beam. The mirror darkens, so the light does not hurt your eyes.',
  },
  arm: {
    what: 'A pad that folds down from the middle of the back seat. It often has cup holders.',
    example: 'When two people sit in the back, both can rest an arm on it. It folds away when a third person sits there.',
  },
  tail: {
    what: 'The boot door opens and closes with a motor when you press a button.',
    example: 'You come back with heavy bags. You press a button and the boot opens by itself.',
  },
  touch: {
    what: 'A screen in the middle of the dashboard that you use like a phone.',
    example: 'You use it for songs, calls, maps and the picture from the rear camera.',
  },
  cp: {
    what: 'Your iPhone’s maps, music and calls show up on the car screen, without a cable. Most cars that have this also support Android phones.',
    example: 'You get in with the phone in your pocket, and Google Maps opens on the big screen.',
  },
  chg: {
    what: 'A flat pad that charges your phone when you put the phone on it.',
    example: 'You drop your phone on the pad while you drive, with no cable to plug in. Your phone must support wireless charging.',
  },
  usbc: {
    what: 'Small oval charging sockets for the back seat. Most new phones use this type of plug.',
    example: 'On a family trip, people in the back charge their phones without passing cables to the front.',
  },
  conn: {
    what: 'An app on your phone that talks to your car over the internet.',
    example: 'You forgot if you locked the car. You check and lock it from your phone. Some cars can also start the AC before you get in. It may need a paid plan after a few years.',
  },
  spk: {
    what: 'Speakers made by a known sound company, such as JBL, Bose or Harman Kardon.',
    example: 'Music usually sounds clearer and fuller. If you mostly take calls or listen to the radio, normal speakers are fine.',
  },
  led: {
    what: 'Modern headlights that give a bright white light and use little power.',
    example: 'On a dark highway you see holes and people earlier than with older yellow bulbs.',
  },
  fog: {
    what: 'Extra lights placed low on the front bumper. They light the road just in front of the car.',
    example: 'In winter fog, normal headlights bounce back and you see only white. Low lights help you see the edge of the road.',
  },
  ahl: {
    what: 'The headlights turn on and off by themselves, depending on how dark it is.',
    example: 'You enter a tunnel and the lights turn on. You come out and they turn off.',
  },
  awip: {
    what: 'A sensor on the front glass feels the rain and starts the wipers at the right speed.',
    example: 'It starts to rain while you overtake a truck. The wipers start without you touching anything.',
  },
  alloy: {
    what: 'Wheels made from a light metal mix, instead of plain steel wheels with a plastic cover.',
    example: 'They look better and are a bit lighter. A deep pothole can crack them, and they cost more to replace.',
  },
  sun: {
    what: 'A glass window in the roof that you can open.',
    example: 'You let in fresh air and light on a cool evening. In summer it can make the car hotter. Never stand out of it while the car moves.',
  },
  pano: {
    what: 'A very large glass roof that covers the front and the back seats.',
    example: 'The car feels open and bright, and people in the back enjoy it too. In summer it can let in more heat.',
  },
  rails: {
    what: 'Two long bars on the roof, one on each side.',
    example: 'You can fix a luggage carrier to them for a long trip. On some cars they are only for looks, so check with the dealer.',
  },
}
