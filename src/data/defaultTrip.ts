import { TripState } from '../types/trip';

export const DEFAULT_TRIP_STATE: TripState = {
  activeTab: 'overview',
  selectedDay: 1,
  trackerFilter: 'All',
  trackerSearch: '',
  crew: [
    'Ari Franklin',
    'James Slagle',
    'Dave Stoffer',
    'Will Kornbaum',
    'Matt Redinger',
    'Grady Carter (TYO)',
    'Matt Wilcox (TYO)',
    'Mike Robinson (HKD)',
  ],
  groupBookings: [
    {
      id: 'gb-1',
      label: 'Tokyo Hatsudai Airbnb',
      detail: 'Jan 24 (4 PM) – Jan 28 (10 AM)',
      status: 'Booked',
    },
    {
      id: 'gb-2',
      label: 'Veltra Private Van (HND → Airbnb)',
      detail: 'Sun, Jan 24 • 3:45 PM pickup',
      status: 'Booked',
    },
    {
      id: 'gb-3',
      label: 'JAL JL 523 (HND → CTS)',
      detail: 'Thu, Jan 28 • 4:40 PM – 6:20 PM (20 kg limit)',
      status: 'Booked',
    },
    {
      id: 'gb-4',
      label: 'Nissan Serena Class W4 (CTS)',
      detail: 'Jan 28 (6:45 PM) – Feb 1',
      status: 'Booked',
    },
    {
      id: 'gb-5',
      label: 'Niseko Hirafu Airbnb',
      detail: 'Jan 28 (3 PM) – Feb 1 (10 AM)',
      status: 'Booked',
    },
  ],
  prepItems: [
    {
      id: 'prep-idp',
      title: 'International Driving Permit (AAA)',
      category: 'Documents',
      status: 'Todo',
      notes:
        'Required for Go-Karts (Street Kart Shibuya) and Nissan Serena rental in Hokkaido. ~$20 in person at AAA with US license + 2 passport photos.',
      url: 'https://www.aaa.com/vacation/idpf.html',
    },
    {
      id: 'prep-luup',
      title: 'LUUP App Registration + Traffic Quiz',
      category: 'Apps & Transit',
      status: 'Todo',
      notes:
        'Register with passport + credit card and pass 100% in-app traffic quiz before the Imperial Palace scooter ride.',
      url: 'https://luup.sc/en/',
    },
    {
      id: 'prep-suica',
      title: 'Suica / PASMO in Apple Wallet',
      category: 'Apps & Transit',
      status: 'Todo',
      notes:
        'Load ¥3,000–¥5,000 for Tokyo Metro, Keio New Line (Hatsudai), and konbini tap-to-pay.',
      url: '',
    },
    {
      id: 'prep-cash',
      title: 'Japanese Yen Cash (JPY)',
      category: 'Money',
      status: 'Todo',
      notes:
        'Essential for Omoide Yokocho, Golden Gai, ramen ticket machines, and small shops. 7-Eleven ATMs accept foreign cards.',
      url: '',
    },
    {
      id: 'prep-tattoo',
      title: 'Tattoo Cover-Up Patches / Bandages',
      category: 'Packing',
      status: 'Todo',
      notes:
        'Pack waterproof patches. Thermae-Yu sells ¥330 stickers at desk; Sauna Dojo & Niseko onsens are tattoo-friendly.',
      url: '',
    },
    {
      id: 'prep-shoes',
      title: 'Clean Indoor Gym Shoes + Closed-Toe Shoes',
      category: 'Packing',
      status: 'Todo',
      notes:
        'Closed-toe shoes required for Go-Karts (Mon, Jan 25). Clean indoor shoes required for CrossFit Otemachi (Wed, Jan 27).',
      url: '',
    },
    {
      id: 'prep-shuttle',
      title: 'Book Airbnb → Haneda Shuttle (Jan 28)',
      category: 'Bookings',
      status: 'Todo',
      notes:
        'Target 11:15 AM pickup from Hatsudai Airbnb (or adjust for JL 523 4:40 PM departure). Currently marked Not Booked in Google Doc.',
      url: '',
    },
    {
      id: 'prep-cf',
      title: 'Confirm CrossFit Otemachi Drop-In (Jan 27)',
      category: 'Bookings',
      status: 'Todo',
      notes:
        'Message via WhatsApp or email for group of 7, class time, and drop-in fee. Backups: CrossFit Roppongi, Minami-Azabu.',
      url: '',
    },
  ],
  days: [
    {
      dayNum: 1,
      date: 'Sun, Jan 24',
      title: 'Arrive Tokyo → Omoide Yokocho & Golden Gai',
      location: 'Haneda (HND) → Hatsudai / Shinjuku',
      summary:
        'Crew lands at Haneda (HND), takes the Veltra private van to the Hatsudai Airbnb, regroups, and kicks off in Shinjuku alleys.',
      blocks: [
        {
          id: 'd1-b1',
          time: '2:05–3:45 PM',
          title: 'Arrive Haneda (HND) & Veltra Private Van to Hatsudai',
          details:
            'Crew lands at HND 2:05–3:05 PM JST and meets the Veltra private van at 3:45 PM for direct transfer to the Hatsudai Airbnb.',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd1-b2',
          time: '4:00 PM+',
          title: 'Check into Hatsudai Airbnb',
          details:
            "Drop bags, shower, regroup. Host Toki welcomes us at the Buddhist temple Airbnb with freshly prepared matcha in 'Ryurei' style (chairs & table; optional to try whisking it yourself). 7-Eleven is right outside for yen ATM & konbini snacks.",
          status: 'Booked',
          note: '',
        },
        {
          id: 'd1-b3',
          time: 'Evening',
          title: 'Dinner at Omoide Yokocho & Golden Gai Bar Crawl',
          details:
            '1 train stop or 25-min walk to Shinjuku. Cash only! Smoke-filled yakitori alleys + 200 tiny 6–8 seat bars.',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 2,
      date: 'Mon, Jan 25',
      title: 'Workout + Sauna + Go Karts + Whisky Tasting + Conveyor Belt Sushi',
      location: 'Hatsudai / Yoyogi / Shibuya',
      summary:
        "Big Tokyo action day: ~9 AM relay workout, men's sauna, Street Kart convoy, guided whisky tasting, and late-evening conveyor belt sushi.",
      blocks: [
        {
          id: 'd2-b1',
          time: '7:30 AM',
          title: 'Quick Konbini Breakfast at 7-Eleven',
          details:
            'Grab light onigiri, egg-salad sando, or coffee right outside the Airbnb. Bring change of clothes for after sauna.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd2-b2',
          time: '~9:00 AM',
          title: 'Relay Workout at Yoyogi Park (Oda Park)',
          details:
            'No required time—aim for around 9 AM. 1.5 km warm-up jog from Hatsudai Airbnb to Oda Park on the south side of Yoyogi Park. Teams, stakes, and a relay on the lawns.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd2-b3',
          time: 'Post-Workout',
          title: 'Sauna Dojo, Shibuya (Udagawacho)',
          details:
            '7th/8th floor, 5 min from Shibuya Station. ¥1,500 (60m) or ¥1,800 (90m) at ticket machine. Naked, wash thoroughly first, silent bath area, tattoos allowed.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd2-b4',
          time: 'Midday',
          title: 'Drop gym clothes at Airbnb + Casual Ramen Lunch',
          details:
            'Split into groups of 2–3 for counter seating; bring yen cash. Options: Machida Shoten Hatsudai (5 min, 25 seats, no credit cards, Suica works), Menya Kohaku (7 min, 8 seats, cash only, English menu), Anaya (7 min, ~¥1,100, 11 seats, cash only), Gamushara Hatsudai (10 min, no credit cards, e-money works), Yaguratei (10 min, 19 seats, cash only), AFURI Ebisu (~30 min train, 11 am–5 am), or Tokyo Ramen Street (https://www.tokyoeki-1bangai.co.jp/street/ramen/en/).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd2-b5',
          time: '2:30 PM',
          title: 'Street Kart Shibuya Annex (H2-S Route)',
          details:
            'Location: THE CITY Shibuya, 2F, 10-11 Maruyamacho (30-min walk from Airbnb or 5 min from Shinsen Station). Check in 2:30 PM, 1-hr drive at 3:00 PM (Dogenzaka, Shibuya Scramble, Omotesando, Harajuku). MUST bring: Passport, US license, International Driving Permit, closed shoes.',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd2-b6',
          time: '7:00 PM',
          title: 'Omoide Journey Japanese Whisky Tasting',
          details:
            'Leave Airbnb by 6:15 PM (20–25 min walk). Meet at Starbucks at Yoyogi-Uehara Station (3-8-5 Nishihara). ~10 pours + snacks.',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd2-b7',
          time: 'Late Evening (after ~9:00 PM)',
          title: 'Conveyor Belt Sushi (Post-Whisky)',
          details:
            'Options: Heiroku Sushi Omotesando (closes around 9:30 pm—only works if we finish early; check last-order times before we go), Ichiban Shimbashi (3-16-4 Shimbashi, Minato-ku, open until 11:30 pm, 23 seats, accepts credit cards), Uogashi Nihon-Ichi Shibuya Dogenzaka (2-9-1 Dogenzaka, standing bar, open until 11 pm), or Tenkazushi Shibuya Dogenzaka (2-9-10 Dogenzaka, K&K Building B1).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd2-b8',
          time: 'Late Night',
          title: 'Shibuya Scramble & Karaoke',
          details:
            'Options: Uta Hiroba (27-6 Udagawacho, 5F Shibuya T Building, ~5-min walk from Shibuya Station, open ~10 am–6 am), Karaoke Kan (30-8 Udagawacho, ask for room 601 in annex, open until ~5 am), Karaoke Pasela (3-min walk from Hachiko exit, open until 5 am, online reservations), or Karaoke Rainbow (5-min walk, open until 5 am).',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 3,
      date: 'Tue, Jan 26',
      title: 'Temple Morning + Tsukiji + Thermae-Yu + Omakase',
      location: 'Hatsudai / Tsukiji / Shinjuku / Aoyama',
      summary:
        'Early temple morning practice with our hosts, Tsukiji Outer Market brunch, Thermae-Yu soak, flexible lunch & city wandering, sunset skyline, and 2-Michelin-star sushi.',
      blocks: [
        {
          id: 'd3-b1',
          time: '6:30–7:30 AM',
          title: 'Temple Morning Practice with Our Hosts',
          details:
            '6:30 AM sutra chanting • 6:45 AM Zen meditation • 7:00 AM traditional rice porridge breakfast • 7:30 AM matcha tea. Partial participation is optional; open regardless of religion. Wear comfortable clothes and clean socks (shoes off at temples); cushions and chairs available.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd3-b2',
          time: 'Morning',
          title: 'Tsukiji Outer Market Brunch',
          details:
            'Head over right after Temple Morning. Most shops run ~8/9 am–2 pm; bring yen cash for uni, tuna, tamagoyaki, and street food stalls.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd3-b3',
          time: 'Late Morning',
          title: 'Thermae-Yu (Kabukicho, Shinjuku)',
          details:
            '¥3,100 weekday entry (¥2,900 members; includes towels/robe; midnight–6 am +¥2,000). 90°C dry sauna, 50°C salt mist sauna, 17°C cold plunge, outdoor bath, plus rooftop sports bar & gym included. Tattoos: buy ¥330 sticker at desk (show passport).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd3-b4',
          time: 'Lunch',
          title: 'Lunch (If Needed)',
          details:
            'Options: Katsu Pulipo (4-min walk from Thermae-Yu, Tabelog Tonkatsu 100 2024), Maruya (3-min walk from Airbnb for soba, udon & donburi), or Go Go Curry (15 min from Airbnb, Kabukicho/Roppongi).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd3-b5',
          time: 'Late Afternoon',
          title: 'Observatory & Optional Temple Wanders',
          details:
            'Tokyo Metropolitan Government Building (~25-min walk from Airbnb, 45F South Observatory, arrive ~4 pm for sunset/Mt. Fuji, passport required). Other options: Asakusa (~45 min by train), Senso-ji Temple (~45 min by train, in Asakusa), or Kanda Myojin Shrine (~30 min by train).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd3-b6',
          time: '8:00 PM',
          title: 'Omakase at Aoyama Sushi Umi (2 Michelin Stars)',
          details:
            '3-2-8 Minami-Aoyama (~10-min walk from Gaienmae Station, ~50-min walk from Airbnb). Arrive by 7:45 PM! Smart casual (no shorts/hats/athletic wear), NO cologne. Eat nigiri within 30s, no tipping. (~$300 pp).',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd3-b7',
          time: 'Late Night',
          title: 'Karaoke Pasela or Roku Nana',
          details:
            'Karaoke Pasela (~25-min walk from Umi; see Mon Jan 25 karaoke list — bring 2–3 songs ready + a group closer) or Roku Nana (hidden rooftop speakeasy bar in Roppongi, ~25-min walk from Umi).',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 4,
      date: 'Wed, Jan 27',
      title: 'Palace Run + Jazz Kissa + Shopping + Dinner + Last Night in Tokyo',
      location: 'Chiyoda / Yotsuya / Harajuku / Shibuya',
      summary:
        'Imperial Palace loop, silent vinyl listening at Eagle Jazz Kissa, optional lunch, exploring and shopping, dinner options, and last full night in Tokyo.',
      blocks: [
        {
          id: 'd4-b1',
          time: 'Morning',
          title: '5K / 10K Imperial Palace Loop',
          details:
            'Ride LUUP electric scooters (~25–30 min, ~6 km, bring gloves!) or take Keio/Toei Shinjuku/Yurakucho train to Sakuradamon Station (~¥300). Run counterclockwise.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd4-b2',
          time: 'Late Morning (11:30 AM+)',
          title: 'Eagle Jazz Kissa (Yotsuya)',
          details:
            'Founded 1967; 4,000+ vinyls & 7,000 CDs. Opens at 11:30 AM, cash only. Order coffee and listen in complete silence—no talking over the music.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd4-b3',
          time: 'Lunch (Optional)',
          title: "Henry's Burger (Daikanyama)",
          details:
            '~30 min by train from Airbnb. 100% wagyu smash burgers; likely takeout.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd4-b4',
          time: 'Afternoon',
          title: 'Explore & Shop',
          details:
            'Meiji Jingu (~20 min by train from Airbnb) and Takeshita Street (Harajuku). Shopping stops: Hinoya Plus Mart Ueno (10 am–8 pm, ~30 min train), Bingo Shibuya vintage clothes (Udagawacho, 11 am–10 pm, ~25 min train), and BAPE Store Harajuku (~25 min train).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd4-b5',
          time: 'Evening',
          title: 'Dinner Options',
          details:
            'Sushi: Sushi Rosyu (TableCheck; groups of 5+ call 050-1721-1561, Japanese only), Sushi Kenzan (~¥8,000–8,800 / $55–60 pp), or Sushi Yoshino (Shinjuku). Other: Kobe Biidoro (Hatsudai, 7-min walk, 5 pm–midnight), Sakuratei (Harajuku, okonomiyaki, 11 am–11 pm). Izakayas: Gonpachi Nishi-Azabu (40 min from Airbnb), Juniso Dori Jidori Yakitori Ya (¥8,000–10,000 pp, 12 min, on Tabelog), Kumamoto Bokujou Chokuei Terashima Shoten (¥5,000–6,000 pp, 8 min, on Tabelog), Sake to Meshi Daidai (¥4,000–5,000 pp, 10 min, cards OK, on Tabelog), Kushi Katsu Tanaka Hatsudai (¥2,000–3,000 pp, 8 min, on Tabelog).',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd4-b6',
          time: 'Night',
          title: 'Last Full Night in Tokyo',
          details:
            "Choose between Shibuya Crossing, Yurakucho Bar Crawl (under the elevated train tracks, cash only), Shibuya Saunas (~20-min walk from Airbnb; confirm Jan 27 is a men's day), or Vinyl Listening Bars in Shibuya, plus optional karaoke.",
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 5,
      date: 'Thu, Jan 28',
      title: 'Tokyo → Sapporo → Niseko Hirafu',
      location: 'HND → CTS → Hirafu',
      summary:
        'Fly north to Hokkaido, pick up the Nissan Serena van, grab dinner in Sapporo or on the way, and check into Hirafu.',
      blocks: [
        {
          id: 'd5-b1',
          time: '10:00 AM',
          title: 'Check out of Hatsudai Airbnb → HND',
          details:
            'Weigh bags first (JAL domestic limit: 20 kg free, ¥440/kg over). Airport shuttle not booked yet. Bag storage note from host: “Please put all your luggage together on the stone floor just inside the front door (the space before the step), and then lock the door using the lock button on the keypad before leaving.”',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd5-b2',
          time: '4:40 PM JST',
          title: 'Fly HND → CTS on JAL JL 523',
          details:
            'Lands New Chitose at 6:20 PM (note: doc prose also mentions JL 519 at 2:35 PM—verify group ticket).',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd5-b3',
          time: '6:45 PM',
          title: 'Pick up Nissan Serena (Class W4) at CTS',
          details:
            'Nissan Rent a Car (2-2-5 Kashiwadai Minami, 0123-27-4123). Shuttle off-airport (~45–60 min). Bring Passport, US license, IDP. Drive on the left!',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd5-b4',
          time: 'Evening / 10:00 PM+',
          title: 'Dinner in Sapporo & Hirafu Airbnb Check-in',
          details:
            'Grab dinner in Sapporo or on the way—skip the grocery stop (supermarkets will likely be closed). Expect to arrive in Hirafu around 10:00 PM or later (check-in is 3 PM+).',
          status: 'Booked',
          note: '',
        },
      ],
    },
    {
      dayNum: 6,
      date: 'Fri, Jan 29',
      title: 'Niseko United Powder Day 1 + Yukoro Onsen',
      location: 'Grand Hirafu & Hanazono',
      summary:
        'First full day chasing Japow on Grand Hirafu & Hanazono, followed by Yukoro Onsen and Bar Gyu+.',
      blocks: [
        {
          id: 'd6-b1',
          time: 'All Day',
          title: 'Ski Grand Hirafu & Hanazono',
          details:
            "Ikon Pass scans right in (or ~$80/day All Mountain pass). If it's snowing, lap the birch trees all day.",
          status: 'Planned',
          note: '',
        },
        {
          id: 'd6-b2',
          time: 'Evening',
          title: 'Dinner & Yukoro Onsen (Onsen & Sauna)',
          details:
            'Rebuilt and reopened late 2025 in local stone & wood. 2F outdoor bath with Mt. Yotei views, cedar sauna, and lounge. ~5-min drive / short walk from Airbnb, gender-separated. Check official site for hours and prices.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd6-b3',
          time: 'Night',
          title: 'Bar Gyu+',
          details:
            'Famous hidden entrance through a refrigerator door with a big Japanese whisky list.',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 7,
      date: 'Sat, Jan 30',
      title: 'Niseko United Powder Day 2 (Annupuri & Niseko Village)',
      location: 'Annupuri / Niseko Village / Rankoshi',
      summary:
        'Explore Annupuri backcountry gates and Niseko Village bowls, followed by private forest sauna & cold plunge at Sauna NALUQ.',
      blocks: [
        {
          id: 'd7-b1',
          time: 'All Day',
          title: 'Ski Annupuri & Niseko Village',
          details:
            'Ride across the interconnected Niseko United peak or take the shuttle over to Annupuri for mellow tree runs and wide bowls.',
          status: 'Planned',
          note: '',
        },
        {
          id: 'd7-b2',
          time: '5:00–7:00 PM',
          title: 'Sauna NALUQ (Private Forest Sauna & Cold Plunge)',
          details:
            'Rankoshi (~20-min drive from Airbnb). ¥18,000 (~$120). Hinoki-wood dome sauna, self-service löyly, clay-pipe & wine-barrel cold plunges. Tattoos fine, swimwear required, drinks OK (no food). Book via Coubic (sauna_naluq) — reservations open 30 days ahead (~Dec 31); free cancellation up to 24 hrs before.',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 8,
      date: 'Sun, Jan 31',
      title: 'Mt. Yotei Backcountry + Akahane Onsen',
      location: 'Mt. Yotei / Rankoshi, Hokkaido',
      summary:
        'Skin up Mt. Yotei (1,898m) with JMGA/IFMGA guides (~$300 pp, 8 hrs) followed by Akahane Onsen (mud onsen).',
      blocks: [
        {
          id: 'd8-b1',
          time: 'All Day',
          title: 'Guided Mt. Yotei Backcountry Tour',
          details: 'Door-to-door pickup, beacon/shovel/probe included.',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd8-b2',
          time: 'Evening',
          title: 'Akahane Onsen (Mud Onsen)',
          details:
            'Old mountain hotel in Rankoshi (~30-min drive from Airbnb). Rare sulfur-rich mud onsen with rustic gender-separated indoor baths and an outdoor bath — "the one to do no matter what."',
          status: 'Planned',
          note: '',
        },
      ],
    },
    {
      dayNum: 9,
      date: 'Mon, Feb 1',
      title: 'Return Nissan Serena & Fly Home',
      location: 'Hirafu → CTS → HND → USA',
      summary:
        '6:30 AM departure from Hirafu, refuel & return Nissan Serena at CTS, and catch flights home.',
      blocks: [
        {
          id: 'd9-b1',
          time: '6:30 AM JST',
          title: 'Leave Hirafu → Return Nissan Serena at CTS',
          details:
            'Allow 2–2.5 hours (+ winter snow buffer) to New Chitose Airport. Refuel before returning the van at Nissan CTS.',
          status: 'Booked',
          note: '',
        },
        {
          id: 'd9-b2',
          time: 'Midday / Afternoon',
          title: 'CTS → HND → Flights Home',
          details:
            'Domestic hop to Haneda and international connections home.',
          status: 'Booked',
          note: '',
        },
      ],
    },
  ],
  links: [
    {
      id: 'lnk-1',
      title: 'Japan Trip 2027 — Full Itinerary (Google Doc)',
      category: 'Core Docs',
      url: 'https://docs.google.com/document/d/1wkE-drdMNqNnAAo7IIiC3bk7XLcrcGDN7exZK0sWcrk/edit',
      status: 'Active',
      notes: 'Master group itinerary & tracker',
    },
    {
      id: 'lnk-2',
      title: 'Tokyo Airbnb (Hatsudai)',
      category: 'Lodging',
      url: 'https://www.airbnb.com/rooms/1490137280755977220',
      status: 'Booked',
      notes: 'Check-in Jan 24 4 PM • Check-out Jan 28 10 AM',
    },
    {
      id: 'lnk-3',
      title: 'Niseko Airbnb (Hirafu)',
      category: 'Lodging',
      url: 'https://www.airbnb.com/rooms/835009633564805788',
      status: 'Booked',
      notes: 'Check-in Jan 28 3 PM • Check-out Feb 1 10 AM',
    },
    {
      id: 'lnk-4',
      title: 'Sauna Dojo Shibuya',
      category: 'Sauna & Onsen',
      url: 'https://teppen-saunadojo.com/',
      status: 'Planned',
      notes: 'Men-only, 24h, tattoo-friendly, ¥1,500–1,800',
    },
    {
      id: 'lnk-5',
      title: 'Street Kart Shibuya',
      category: 'Activities',
      url: 'https://kart.st/',
      status: 'Booked',
      notes: 'Mon Jan 25 at 2:30 PM • Bring IDP + Passport',
    },
    {
      id: 'lnk-6',
      title: 'Thermae-Yu Shinjuku',
      category: 'Sauna & Onsen',
      url: 'https://thermae-yu.jp/',
      status: 'Planned',
      notes: 'Tue Jan 26 • ¥3,100 + ¥330 tattoo sticker',
    },
    {
      id: 'lnk-7',
      title: 'Aoyama Sushi Umi (Tabelog)',
      category: 'Food & Drink',
      url: 'https://tabelog.com/en/tokyo/A1306/A130603/13001179/',
      status: 'Booked',
      notes: 'Tue Jan 26 8:00 PM • Arrive 7:45 PM, smart casual, no cologne',
    },
    {
      id: 'lnk-8',
      title: 'Golden Gai Guide',
      category: 'Food & Drink',
      url: 'https://tokyobecky.com/golden-gai-one-place-not-to-miss-when-in-tokyo/',
      status: 'Reference',
      notes: 'Sun Jan 24 night crawl in Shinjuku',
    },
    {
      id: 'lnk-9',
      title: 'Kobe Biidoro (Near Hatsudai)',
      category: 'Food & Drink',
      url: 'https://biidoro.jp/en/',
      status: 'Idea',
      notes: '7-min walk from Tokyo Airbnb • Wagyu Yakiniku',
    },
    {
      id: 'lnk-10',
      title: 'Sauna Naluq (Hokkaido)',
      category: 'Sauna & Onsen',
      url: 'https://sauna-naluq.main.jp',
      status: 'Idea',
      notes: 'Niseko sauna & cold plunge option',
    },
  ],
};
