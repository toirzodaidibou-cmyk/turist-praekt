import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.ts';
import Place from './models/Place.ts';

dotenv.config();

const seedPlaces = [
  {
    slug: 'safed_dara',
    name: 'Safed Dara Resort',
    address: 'Takob, Dushanbe Region, Tajikistan',
    category: 'resort',
    rating: 4.9,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80',
      'https://images.unsplash.com/photo-1548777123-e216912df7d8?w=800&q=80',
      'https://images.unsplash.com/photo-1582188900658-1a9d0e0a1c20?w=800&q=80',
    ],
    desc: 'Safed Dara is the premier ski and mountain resort in Tajikistan, nestled at 2,350 meters in the stunning Takob valley. Offering world-class skiing in winter and lush alpine trekking in summer, it is the ideal year-round escape for nature lovers, families, and adventure seekers wanting to experience Tajikistan\'s breathtaking mountain landscape.',
    presentationText: 'Escape to a world where the sky touches the earth. Safed Dara is not just a destination; it is an emotion. Breathe in the crisp, pure mountain air as you stand surrounded by majestic, snow-capped peaks. Whether you seek the adrenaline of pristine ski slopes, the quiet serenity of alpine landscapes, or unforgettable moments with your family, Safed Dara offers an experience that touches the soul. Leave the noise of the city behind and discover a sanctuary of nature, adventure, and absolute relaxation. Welcome to the crown jewel of Tajikistan\'s mountains.',
    distance: '~ 50 km from Dushanbe (1.5 hours drive)',
    transport: 'Asian Express buses depart from Dushanbe city center. Shared taxis available from Varzob bazaar. Private transfers can be arranged through local agencies.',
    tip: 'Start your journey early in the morning to avoid traffic and enjoy the crisp mountain air. In winter, book ski equipment rental in advance as it sells out on weekends.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101037.47214741362!2d68.83402778732899!3d38.98322695508687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5eb546706eeb3%3A0xc6c76db3648eb11e!2sSafed-Dara!5e0!3m2!1sen!2s!4v1714488665099!5m2!1sen!2s',
    likes: 245
  },
  {
    slug: 'iskanderkul',
    name: 'Lake Iskanderkul',
    address: 'Fann Mountains, Sughd Region, Tajikistan',
    category: 'lake',
    rating: 4.8,
    images: [
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    ],
    desc: 'Lake Iskanderkul is a breathtaking alpine lake named after Alexander the Great, nestled at 2,195 meters in the Fan Mountains. Famous for its mesmerizing turquoise waters and dramatic mountain backdrop, it draws trekkers, photographers, and nature lovers from across the world seeking Central Asia\'s most stunning natural spectacle.',
    presentationText: 'Discover the legendary Lake Iskanderkul, a shimmering jewel nestled high in the Fann Mountains. Legend says Alexander the Great lost his beloved horse here, and today the lake bears his name forever. Surrounded by towering jagged peaks and lush alpine forests, the turquoise waters reflect the sky like a perfect mirror. Hike to the nearby cascading waterfalls, breathe in the incredibly fresh air, and find profound peace in one of Central Asia\'s most magnificent natural wonders. This is a place that lives in memory forever.',
    distance: '~ 135 km from Dushanbe (3.5 hours drive)',
    transport: 'Shared taxis from Dushanbe run to Ayni, then local transport to the lake. Private 4x4 vehicles are highly recommended due to mountain roads.',
    tip: 'Take the short 1.5 km hike to the "Fan Niagara" waterfall nearby—it is spectacular! Camp by the lake for stargazing. Visit in July–August for best weather.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49747.88126848243!2d68.33777501064246!3d39.07172087545928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b43abce94073fb%3A0xe962e21b87a932bb!2sIskanderkul!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 312
  },
  {
    slug: 'hisor_fortress',
    name: 'Hisor Fortress',
    address: 'Hisor Valley, Dushanbe Region, Tajikistan',
    category: 'historical',
    rating: 4.5,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      'https://images.unsplash.com/photo-1571406252241-db0280bd36cd?w=800&q=80',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    ],
    desc: 'Hisor Fortress is an ancient citadel dating back over 2,500 years, standing as a proud symbol of Tajikistan\'s rich Silk Road heritage. Its monumental entrance gates, restored madrasas, and a fascinating historical museum make it one of Central Asia\'s most important archaeological sites and a must-visit destination near Dushanbe.',
    presentationText: 'Step back in time at the magnificent Hisor Fortress. With over 2,500 years of history, this majestic citadel has witnessed the rise and fall of empires, from the Achaemenids to the Timurids. Walk through its iconic arched gates and explore the ancient madrasas, caravanserais, and the fascinating on-site museum. The sweeping views of the green Hisor Valley from the fortress walls are simply unforgettable. A profound journey into the heart of the Silk Road and the deep cultural heritage of the Tajik people awaits you here.',
    distance: '~ 30 km from Dushanbe (45 minutes drive)',
    transport: 'Minibuses and shared taxis run constantly from Zarnisor bazaar in Dushanbe. Very affordable and frequent. Taxis available for private hire.',
    tip: 'Visit during late afternoon—the golden sunset over the ancient walls creates incredible photography opportunities. Combine with Hissar Natural Reserve nearby.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3119.531068!2d68.5391!3d38.5342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzhjMDAnMTUuMSJOIDY4wrAzMicyMC44IkU!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 156
  },
  {
    slug: 'pamir_highway',
    name: 'Pamir Highway',
    address: 'GBAO (Gorno-Badakhshan), Tajikistan',
    category: 'mountain',
    rating: 5.0,
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
    ],
    desc: 'The Pamir Highway (M41) is one of the world\'s highest and most dramatic road journeys, traversing the "Roof of the World" at altitudes exceeding 4,600 meters. Stretching over 1,200 km through Tajikistan\'s GBAO region, this epic route passes ancient Silk Road caravanserais, crystal-clear alpine lakes, and remote Pamiri villages.',
    presentationText: 'Welcome to the Roof of the World. The Pamir Highway is not just a road—it is one of the greatest adventures on the planet. Traverse high-altitude deserts shimmering in silence, witness towering 7,000-meter peaks piercing the clouds, and meet the extraordinarily hospitable Pamiri people who have survived here for millennia. Every turn offers a landscape more dramatic than the last: from crystalline alpine lakes mirroring the sky to deep rugged gorges carved by ancient rivers. This is a journey that changes you forever. Pure, raw nature and absolute awe await.',
    distance: 'Starts ~ 500 km from Dushanbe (Khorog base)',
    transport: 'Shared jeeps and taxis from Dushanbe to Khorog (14–18 hours). Only 4x4 vehicles beyond Khorog. Organized tours strongly recommended for first-time visitors.',
    tip: 'Acclimatize properly in Khorog for 2 days before heading higher to Murghab to avoid altitude sickness. Bring all essentials—facilities are very limited beyond Khorog.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1618600.35!2d71.55!3d38.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzhjMTInMDAuMCJOIDcxwrAzMycwMC4wIkU!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 489
  },
  {
    slug: 'nurek_reservoir',
    name: 'Nurek Reservoir',
    address: 'Nurek, Khatlon Region, Tajikistan',
    category: 'lake',
    rating: 4.7,
    images: [
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80',
    ],
    desc: 'Known as the "Tajik Sea," Nurek Reservoir was created by one of the world\'s tallest dams at 300 meters. Its vast vivid blue waters framed by dramatic red and ochre mountains offer a uniquely dramatic landscape for boat trips, floating house stays, swimming, and some of the most spectacular sunsets in all of Central Asia.',
    presentationText: 'Welcome to the Tajik Sea. Nurek is an awe-inspiring reservoir born from one of the tallest dams ever built by human hands. As you navigate its vast, vibrant sapphire waters surrounded by ancient rust-red mountains, you will feel completely disconnected from the ordinary world. Stay in charming floating dachas rocking gently on the water, enjoy exhilarating boat rides, and witness spectacular sunsets that paint both sky and water in molten gold. Nurek is the ultimate destination for water lovers, photographers, and those craving profound relaxation.',
    distance: '~ 70 km from Dushanbe (1.5 hours drive)',
    transport: 'Frequent shared taxis available from Dushanbe central taxi parks. Booking a private transfer is easy and affordable. Some tour operators run day trips.',
    tip: 'Book a floating dacha (house boat) well in advance during summer weekends, as they are very popular and sell out fast. Bring sunscreen—the reflection off the water intensifies UV.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d101732.1287625!2d69.314218!3d38.384214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDIzJzAzLjIiTiA2OcKwMTgnNTEuMiJF!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 198
  },
  {
    slug: 'varzob_gorge',
    name: 'Varzob Gorge',
    address: 'Varzob District, Dushanbe Region, Tajikistan',
    category: 'river',
    rating: 4.6,
    images: [
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80',
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    ],
    desc: 'Varzob Gorge is Dushanbe\'s most beloved natural escape, carved by the rushing Varzob River through dramatic limestone cliffs draped in lush greenery. Just 20 minutes from the capital, this stunning gorge offers riverside picnic spots, charming teahouses perched over the river, scenic hiking trails, and a refreshing mountain atmosphere.',
    presentationText: 'Just twenty minutes from Dushanbe\'s bustle, a completely different world awaits. Varzob Gorge is where the city breathes. The turquoise Varzob River rushes over smooth boulders between towering cliffs carpeted with wildflowers and ancient walnut trees. Families gather at riverside gazebos, the smell of fresh bread and tea drifts through the clean mountain air, and the sound of rushing water is the only music you need. Whether you hike, picnic, or simply sit and watch the river go by, Varzob restores the soul.',
    distance: '~ 20 km from Dushanbe (30 minutes drive)',
    transport: 'Marshrutka (minibus) No. 58 from Dushanbe central market. Shared taxis are frequent and very cheap. Most locals drive here on weekends.',
    tip: 'Visit on weekdays to avoid weekend crowds. The gorge is beautiful in spring when wildflowers bloom. Bring a picnic—the riverside spots are perfect for outdoor dining.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50000!2d68.8!3d38.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b573b12a7d2e7f%3A0x1234!2sVarzob%20Gorge!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 203
  },
  {
    slug: 'khujand_city',
    name: 'Khujand City',
    address: 'Khujand, Sughd Region, Tajikistan',
    category: 'city',
    rating: 4.4,
    images: [
      'https://images.unsplash.com/photo-1571406252241-db0280bd36cd?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
    ],
    desc: 'Khujand is Tajikistan\'s second-largest city and one of the oldest settlements in Central Asia, with over 2,500 years of history. Known as the "northern capital," it sits on the ancient Silk Road beside the Syr Darya River and offers a captivating blend of restored Soviet-era architecture, a magnificent bazaar, and rich Sogdian history.',
    presentationText: 'Khujand is where history breathes in the present. One of the oldest cities in Central Asia, founded by Alexander the Great himself, this vibrant northern capital pulses with a unique energy. Wander through the magnificent Panjshanbe Bazaar—a sensory explosion of spices, dried fruits, and handwoven silks. Explore the ancient fortress of Khujand, stroll along the beautiful Syr Darya riverside promenade, and discover a city where tradition and modernity dance together in perfect harmony.',
    distance: '~ 310 km from Dushanbe (5–6 hours drive)',
    transport: 'Regular flights from Dushanbe International Airport (45 min). Shared long-distance taxis available from Dushanbe. Bus services also run regularly.',
    tip: 'Visit the Panjshanbe Bazaar early morning for the most authentic experience. Try the local specialty—oshi palov (pilaf)—considered the finest in all of Tajikistan.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000!2d69.63!3d40.29!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5eb546706eeb3%3A0xc6c76db3648eb11e!2sKhujand!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 134
  },
  {
    slug: 'wakhan_valley',
    name: 'Wakhan Valley',
    address: 'Ishkashim District, GBAO, Tajikistan',
    category: 'mountain',
    rating: 4.9,
    images: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    ],
    desc: 'The Wakhan Valley is one of the world\'s most remote and spectacular corridors, straddling Tajikistan and Afghanistan along the ancient Silk Road. Flanked by the Hindu Kush and Pamir ranges with Afghanistan visible across the Panj River, it offers ancient Silk Road fortresses, hot springs, and encounters with the warm Wakhi people.',
    presentationText: 'The Wakhan Valley is the very edge of the world—and the beginning of wonder. This remote corridor between the mighty Hindu Kush and the Pamirs has been a Silk Road passage for millennia. Walk the same ancient paths as Marco Polo. Visit crumbling Silk Road fortresses perched on cliffs above the rushing Panj River, with Afghanistan visible just across the water. Soak in natural hot springs at the foot of glaciers. Share tea with the proud Wakhi people who have called this impossible landscape home for generations. This is travel at its most profound.',
    distance: '~ 750 km from Dushanbe (14–16 hours drive)',
    transport: 'Fly to Khorog first, then hire a 4x4 jeep with local driver for the Wakhan Corridor. The road requires experienced off-road drivers. No public transport.',
    tip: 'This is a multi-day expedition requiring advance planning. Carry all food and supplies. A permit (GBAO permit) is required and must be arranged before your trip.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500000!2d73.2!3d37.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDA2JzAwLjAiTiA3M8KwMTInMDAuMCJF!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 367
  },
  {
    slug: 'karakul_lake',
    name: 'Karakul Lake',
    address: 'Murghab District, GBAO, Tajikistan',
    category: 'lake',
    rating: 4.8,
    images: [
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&q=80',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
      'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80',
    ],
    desc: 'Karakul is the highest lake in Tajikistan at 3,914 meters, sitting in a meteorite crater formed 25 million years ago in the heart of the Pamir plateau. Its desolate, otherworldly beauty—deep blue waters surrounded by barren high-altitude desert with 7,000-meter peaks—makes it one of the most extraordinary natural sights on Earth.',
    presentationText: 'Born from a meteorite impact 25 million years ago, Karakul Lake sits at nearly 4,000 meters in the silence of the Pamir plateau—a place that feels like another planet. The lake\'s deep sapphire waters are rimmed by a vast crater of wind-sculpted desert, with the immense peaks of the Academy of Sciences Range rising beyond. The air is thin, the silence is absolute, and the sky at night reveals a sea of stars undimmed by any light pollution. This is nature in its most primal, humbling form.',
    distance: '~ 650 km from Dushanbe (on the Pamir Highway)',
    transport: 'Accessible only by 4x4 vehicle along the Pamir Highway from Murghab. Best included as part of a Pamir Highway expedition with a guide.',
    tip: 'Altitude sickness is a real risk—acclimatize in Murghab first. Bring warm layers even in summer as temperatures drop dramatically at night. Photography is extraordinary at dawn.',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d200000!2d73.5!3d39.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDA2JzAwLjAiTiA3M8KwMzAnMDAuMCJF!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 278
  },
  {
    slug: 'dushanbe_city',
    name: 'Dushanbe City',
    address: 'Dushanbe, Capital of Tajikistan',
    category: 'city',
    rating: 4.3,
    images: [
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
      'https://images.unsplash.com/photo-1571406252241-db0280bd36cd?w=800&q=80',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    desc: 'Dushanbe, the capital of Tajikistan, is a surprisingly green and vibrant city boasting the world\'s second-tallest flagpole, beautiful Rudaki Avenue lined with fountains and roses, a world-class national museum, and excellent restaurants serving authentic Tajik and international cuisine—a perfect gateway to the country\'s natural wonders.',
    presentationText: 'Dushanbe means "Monday" in Persian—it was once a small Monday bazaar. Today it is one of Central Asia\'s most livable capitals, a city of fountains, roses, and wide boulevards shaded by ancient plane trees. Stroll down the elegant Rudaki Avenue, visit the magnificent National Museum of Tajikistan with its priceless artifacts, marvel at the world\'s second-tallest flagpole flying the Tajik flag, and dine at restaurants where the flavors of the Silk Road come alive. Dushanbe is not just a transit hub—it is a destination in its own right.',
    distance: '0 km — The Capital City',
    transport: 'International flights via Dushanbe International Airport. Well-connected by taxi, marshrutka, and bus within the city. Affordable and safe public transport.',
    tip: 'Visit the Green Bazaar for the best local produce, nuts, and dried fruits. The National Museum is a must. Try to attend a national celebration if your visit aligns with Navruz (March 21).',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100000!2d68.77!3d38.56!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b573b12a7d2e7f%3A0x8ae2e30c3ddff6b8!2sDushanbe!5e0!3m2!1sen!2s!4v1714500000000!5m2!1sen!2s',
    likes: 422
  }
];

const importData = async () => {
  try {
    await connectDB();
    await Place.deleteMany();
    console.log('Old places deleted.');
    await Place.insertMany(seedPlaces);
    console.log(`✅ Database successfully seeded with ${seedPlaces.length} real Tajikistan places!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

importData();
