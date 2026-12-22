import type { FeatureId } from './features'

export interface FeaturePhoto {
  /** File name on Wikimedia Commons. The photo loads from there; no copy is kept in this project. */
  file: string
  by: string
  licence: string
  /** What to look at. The photo may show another car than the one picked. */
  show: string
  /** Show the whole picture, when cropping would cut off the important part. */
  whole?: boolean
}

/** Free example photos. A feature without a clear free photo has only text. */
export const FEATURE_PHOTOS: Partial<Record<FeatureId, FeaturePhoto>> = {
  air: { file: 'Peugeot 306 airbags deployed.jpg', by: 'Janipewter', licence: 'CC BY-SA 3.0', show: 'Front airbags after they opened. Normally they are hidden.' },
  tpms: { file: 'Chevy Cruze TPMS display.jpg', by: 'WillisMoon', licence: 'CC BY 4.0', show: 'The dashboard shows the air in each tyre.' },
  defog: { file: 'Rear window defrost.png', by: 'Soupeurfaive', licence: 'CC BY-SA 3.0', show: 'Look for this sign on the button.', whole: true },
  wiper: { file: 'Rear wiper on an SUV.jpg', by: 'EurovisionNim', licence: 'CC BY-SA 4.0', show: 'The small wiper on the back glass.' },
  head: { file: 'Headrest.jpg', by: 'BrendelSignature', licence: 'CC BY-SA 3.0', show: 'A headrest raised on its metal rods.' },
  adas: { file: 'Collision Warning Brake Support.jpg', by: 'Ford Motor Company', licence: 'CC BY 2.0', show: 'The car watches the road ahead and helps you brake.' },
  cam: { file: 'Lexus backup camera1.jpg', by: 'banoootah_qtr', licence: 'CC BY 2.0', show: 'The screen shows the road behind the car.' },
  psen: { file: 'VW Golf VII - Parking sensor 02.jpg', by: 'Basotxerri', licence: 'CC BY-SA 4.0', show: 'The small round dot is a parking sensor.' },
  front: { file: 'VW Golf VII - Parking sensor 02.jpg', by: 'Basotxerri', licence: 'CC BY-SA 4.0', show: 'The small round dot is a parking sensor.' },
  c360: { file: 'Elgrand-aroundviewmonitor.jpg', by: 'Ypy31', licence: 'Public domain', show: 'Left side of the screen: the car seen from above.' },
  cruise: { file: 'Cruise Control - 2014 Scion tC (15826615936).jpg', by: 'Michael Sheehan', licence: 'CC BY 2.0', show: 'SET holds your speed. CANCEL stops it.' },
  epb: { file: 'Elektrische Feststellbremse VW Touran.jpg', by: 'Abby M.', licence: 'CC BY-SA 3.0', show: 'The top button is the parking brake.', whole: true },
  paddle: { file: 'Paddle Shifter Honda Accord 2013.JPG', by: 'Herrfous', licence: 'CC0', show: 'The fingers are pulling the small lever.', whole: true },
  modes: { file: 'Drive Mode Controls - 2014 BMW 335i xDrive GT (14371709229).jpg', by: 'Michael Sheehan', licence: 'CC BY 2.0', show: 'Buttons to pick a drive mode, next to the gear lever.' },
  pseat: { file: 'File-Power seats.jpg', by: 'BrendelSignature', licence: 'CC BY-SA 3.0', show: 'Buttons that move the seat.', whole: true },
  emir: { file: 'Mirror control.JPG', by: 'Ballista', licence: 'CC BY-SA 3.0', show: 'The small round switch moves the mirrors.' },
  dim: { file: 'Rear-view mirror.jpg', by: 'Dcoetzee', licence: 'Public domain', show: 'This is the mirror that turns darker.' },
  arm: { file: 'Armrest.jpg', by: 'BrendelSignature', licence: 'CC BY-SA 3.0', show: 'A folded-down armrest with two cup holders.' },
  tail: { file: 'The rearview of Citroën C3 (3rd generation) with her trunk open.jpg', by: 'Tokumeigakarinoaoshima', licence: 'CC BY-SA 4.0', show: 'An open boot door. A powered one moves by itself.' },
  touch: { file: 'Kia UVO Premium 1.0 Headunit from a 2015 K900.png', by: 'UVOwiki', licence: 'CC BY-SA 4.0', show: 'The screen in the middle of the dashboard.' },
  cp: { file: '2023 Volkswagen ID.4 running wireless CarPlay.jpg', by: 'Sunnyboy122', licence: 'CC0', show: 'Phone apps on the car screen.' },
  chg: { file: 'Wireless Charging Pad 2018.jpg', by: 'Seawhelan', licence: 'CC BY-SA 4.0', show: 'A charging pad. In a car it is built in near the gear lever.', whole: true },
  usbc: { file: 'USB-C plug, focus stacked.jpg', by: 'Tomato86', licence: 'CC BY-SA 4.0', show: 'The plug that fits into this socket.' },
  led: { file: '2014 Toyota Corolla LED Headlight.jpg', by: 'A. Bailey', licence: 'CC BY-SA 3.0', show: 'A headlight with LED lights.' },
  alloy: { file: 'Alumwheel.jpg', by: 'Angela2109', licence: 'Public domain', show: 'A light metal wheel.' },
  sun: { file: 'Slidingmoonroof.jpg', by: 'ren0talk', licence: 'CC BY-SA 2.5', show: 'The dark glass part of the roof opens.' },
}
