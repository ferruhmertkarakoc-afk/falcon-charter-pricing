/**
 * Curated global airport database for the Falcon Charter Pricing Tool.
 *
 * Coverage: ~270 large/medium airports with worldwide charter relevance.
 * Columns: [icao, iata, name, city, country, elevation_ft, typeCode, lat, lon]
 *   typeCode: L=large  M=medium  S=small
 *
 * To regenerate from the full OurAirports CSV dataset run:
 *   node scripts/fetch-airports.mjs
 */

import type { Airport } from '../types'

type Row = readonly [
  string, string, string, string, string,
  number, 'L' | 'M' | 'S',
  number, number,
]

const RAW: Row[] = [
  // ── Middle East ──────────────────────────────────────────────────────────
  ['OERK', 'RUH', 'King Khalid International Airport',                 'Riyadh',            'Saudi Arabia',             2049, 'L',  24.9576,  46.6988],
  ['OMDW', 'DWC', 'Al Maktoum International Airport',                  'Dubai',              'United Arab Emirates',      114, 'L',  24.8963,  55.1614],
  ['OMDB', 'DXB', 'Dubai International Airport',                       'Dubai',              'United Arab Emirates',       62, 'L',  25.2528,  55.3644],
  ['OMAA', 'AUH', 'Abu Dhabi International Airport',                   'Abu Dhabi',          'United Arab Emirates',       88, 'L',  24.4330,  54.6511],
  ['OMSJ', 'SHJ', 'Sharjah International Airport',                     'Sharjah',            'United Arab Emirates',      111, 'M',  25.3286,  55.5172],
  ['OMAM', 'AAN', 'Al Ain International Airport',                      'Al Ain',             'United Arab Emirates',      869, 'M',  24.2617,  55.6092],
  ['OMFJ', 'FJR', 'Fujairah International Airport',                    'Fujairah',           'United Arab Emirates',      152, 'M',  25.1122,  56.3240],
  ['OMRK', 'RKT', 'Ras Al Khaimah International Airport',              'Ras Al Khaimah',     'United Arab Emirates',      102, 'M',  25.6135,  55.9388],
  ['OOMS', 'MCT', 'Muscat International Airport',                      'Muscat',             'Oman',                       48, 'L',  23.5932,  58.2844],
  ['OOSA', 'SUH', 'Salalah Airport',                                   'Salalah',            'Oman',                       73, 'M',  17.0387,  54.0913],
  ['OTHH', 'DOH', 'Hamad International Airport',                       'Doha',               'Qatar',                      13, 'L',  25.2731,  51.6082],
  ['OKBK', 'KWI', 'Kuwait International Airport',                      'Kuwait City',        'Kuwait',                    206, 'L',  29.2267,  47.9689],
  ['OBBI', 'BAH', 'Bahrain International Airport',                     'Manama',             'Bahrain',                     6, 'L',  26.2708,  50.6336],
  ['OEJN', 'JED', 'King Abdulaziz International Airport',              'Jeddah',             'Saudi Arabia',               48, 'L',  21.6796,  39.1565],
  ['OEDF', 'DMM', 'King Fahd International Airport',                   'Dammam',             'Saudi Arabia',               72, 'L',  26.4712,  49.7979],
  ['OEMA', 'MED', 'Prince Mohammad Bin Abdulaziz Airport',             'Madinah',            'Saudi Arabia',             2151, 'L',  24.5534,  39.7051],
  ['OEYN', 'YNB', 'Yanbu Airport',                                     'Yanbu',              'Saudi Arabia',               26, 'M',  24.1442,  38.0634],
  ['OEGN', 'GIZ', 'Jizan Regional Airport',                            'Jizan',              'Saudi Arabia',               23, 'M',  16.9011,  42.5858],
  ['OETB', 'TUU', 'Tabuk Regional Airport',                            'Tabuk',              'Saudi Arabia',             2551, 'M',  28.3654,  36.6189],
  ['OLBA', 'BEY', 'Beirut-Rafic Hariri International Airport',         'Beirut',             'Lebanon',                    87, 'L',  33.8209,  35.4886],
  ['OJAM', 'AMM', 'Queen Alia International Airport',                  'Amman',              'Jordan',                   2395, 'L',  31.7226,  35.9932],
  ['LLBG', 'TLV', 'Ben Gurion International Airport',                  'Tel Aviv',           'Israel',                    135, 'L',  32.0114,  34.8867],
  ['HECA', 'CAI', 'Cairo International Airport',                       'Cairo',              'Egypt',                     382, 'L',  30.1219,  31.4056],
  ['HEGN', 'HRG', 'Hurghada International Airport',                    'Hurghada',           'Egypt',                      52, 'M',  27.1783,  33.7994],
  ['HESH', 'SSH', 'Sharm El Sheikh International Airport',             'Sharm El Sheikh',    'Egypt',                     143, 'M',  27.9773,  34.3950],
  ['OIIE', 'IKA', 'Tehran Imam Khomeini International Airport',        'Tehran',             'Iran',                     3305, 'L',  35.4161,  51.1522],
  ['OIII', 'THR', 'Tehran Mehrabad International Airport',             'Tehran',             'Iran',                     3962, 'M',  35.6892,  51.3134],
  ['OIFM', 'IFN', 'Isfahan International Airport',                     'Isfahan',            'Iran',                     5059, 'M',  32.7508,  51.8613],
  ['OSDI', 'DAM', 'Damascus International Airport',                    'Damascus',           'Syria',                    2020, 'L',  33.4115,  36.5156],

  // ── Europe – United Kingdom ───────────────────────────────────────────────
  ['EGLL', 'LHR', 'Heathrow Airport',                                  'London',             'United Kingdom',             83, 'L',  51.4775,  -0.4614],
  ['EGKK', 'LGW', 'Gatwick Airport',                                   'London',             'United Kingdom',            202, 'L',  51.1481,  -0.1903],
  ['EGLC', 'LCY', 'London City Airport',                               'London',             'United Kingdom',             19, 'M',  51.5053,   0.0553],
  ['EGSS', 'STN', 'London Stansted Airport',                           'London',             'United Kingdom',            348, 'L',  51.8849,   0.2350],
  ['EGGW', 'LTN', 'London Luton Airport',                              'Luton',              'United Kingdom',            526, 'M',  51.8747,  -0.3683],
  ['EGCC', 'MAN', 'Manchester Airport',                                'Manchester',         'United Kingdom',            256, 'L',  53.3537,  -2.2750],
  ['EGBB', 'BHX', 'Birmingham Airport',                                'Birmingham',         'United Kingdom',            325, 'M',  52.4539,  -1.7480],
  ['EGPH', 'EDI', 'Edinburgh Airport',                                 'Edinburgh',          'United Kingdom',            135, 'M',  55.9500,  -3.3725],
  ['EGPF', 'GLA', 'Glasgow Airport',                                   'Glasgow',            'United Kingdom',             26, 'M',  55.8719,  -4.4330],
  ['EGAA', 'BFS', 'Belfast International Airport',                     'Belfast',            'United Kingdom',            268, 'M',  54.6575,  -6.2158],

  // ── Europe – Germany ──────────────────────────────────────────────────────
  ['EDDM', 'MUC', 'Munich Airport',                                    'Munich',             'Germany',                  1487, 'L',  48.3538,  11.7861],
  ['EDDF', 'FRA', 'Frankfurt Airport',                                 'Frankfurt',          'Germany',                   364, 'L',  50.0264,   8.5432],
  ['EDDB', 'BER', 'Berlin Brandenburg Airport',                        'Berlin',             'Germany',                   157, 'L',  52.3667,  13.5033],
  ['EDDH', 'HAM', 'Hamburg Airport',                                   'Hamburg',            'Germany',                    53, 'M',  53.6304,   9.9882],
  ['EDDL', 'DUS', 'Düsseldorf Airport',                                'Düsseldorf',         'Germany',                   147, 'L',  51.2895,   6.7668],
  ['EDDK', 'CGN', 'Cologne Bonn Airport',                              'Cologne',            'Germany',                   302, 'M',  50.8659,   7.1427],
  ['EDDS', 'STR', 'Stuttgart Airport',                                 'Stuttgart',          'Germany',                  1276, 'M',  48.6899,   9.2220],
  ['EDDP', 'LEJ', 'Leipzig Halle Airport',                             'Leipzig',            'Germany',                   465, 'M',  51.4239,  12.2362],
  ['EDDN', 'NUE', 'Nuremberg Airport',                                 'Nuremberg',          'Germany',                  1046, 'M',  49.4987,  11.0669],

  // ── Europe – France ───────────────────────────────────────────────────────
  ['LFPG', 'CDG', 'Paris Charles de Gaulle Airport',                  'Paris',              'France',                    392, 'L',  49.0097,   2.5478],
  ['LFPO', 'ORY', 'Paris Orly Airport',                               'Paris',              'France',                    292, 'L',  48.7233,   2.3794],
  ['LFPB', 'LBG', 'Paris Le Bourget Airport',                         'Paris',              'France',                    218, 'M',  48.9694,   2.4414],
  ['LFMN', 'NCE', 'Nice Côte d\'Azur Airport',                        'Nice',               'France',                     13, 'L',  43.6584,   7.2159],
  ['LFML', 'MRS', 'Marseille Provence Airport',                        'Marseille',          'France',                     74, 'M',  43.4393,   5.2214],
  ['LFLL', 'LYS', 'Lyon Saint-Exupéry Airport',                       'Lyon',               'France',                    821, 'L',  45.7256,   5.0811],
  ['LFBD', 'BOD', 'Bordeaux-Mérignac Airport',                         'Bordeaux',           'France',                    161, 'M',  44.8283,  -0.7156],
  ['LFMT', 'MPL', 'Montpellier-Méditerranée Airport',                  'Montpellier',        'France',                     17, 'M',  43.5763,   3.9630],

  // ── Europe – Netherlands / Belgium ───────────────────────────────────────
  ['EHAM', 'AMS', 'Amsterdam Schiphol Airport',                        'Amsterdam',          'Netherlands',               -11, 'L',  52.3086,   4.7639],
  ['EBBR', 'BRU', 'Brussels Airport',                                  'Brussels',           'Belgium',                   184, 'L',  50.9014,   4.4844],
  ['EBCI', 'CRL', 'Brussels South Charleroi Airport',                  'Charleroi',          'Belgium',                   614, 'M',  50.4592,   4.4528],

  // ── Europe – Switzerland / Austria ───────────────────────────────────────
  ['LSZH', 'ZRH', 'Zurich Airport',                                   'Zurich',             'Switzerland',              1416, 'L',  47.4647,   8.5492],
  ['LSGG', 'GVA', 'Geneva Airport',                                   'Geneva',             'Switzerland',              1411, 'L',  46.2381,   6.1089],
  ['LSZA', 'LUG', 'Lugano Airport',                                   'Lugano',             'Switzerland',               915, 'M',  46.0043,   8.9106],
  ['LOWW', 'VIE', 'Vienna International Airport',                     'Vienna',             'Austria',                   600, 'L',  48.1103,  16.5697],
  ['LOWS', 'SZG', 'Salzburg Airport',                                 'Salzburg',           'Austria',                  1411, 'M',  47.7933,  13.0043],
  ['LOWI', 'INN', 'Innsbruck Airport',                                'Innsbruck',          'Austria',                  1906, 'M',  47.2602,  11.3440],

  // ── Europe – Spain / Portugal / Canaries ─────────────────────────────────
  ['LEMD', 'MAD', 'Adolfo Suárez Madrid-Barajas Airport',             'Madrid',             'Spain',                    1998, 'L',  40.4936,  -3.5668],
  ['LEBL', 'BCN', 'Barcelona El Prat Airport',                        'Barcelona',          'Spain',                      12, 'L',  41.2971,   2.0785],
  ['LEMG', 'AGP', 'Málaga Airport',                                   'Málaga',             'Spain',                      53, 'M',  36.6749,  -4.4991],
  ['LEPA', 'PMI', 'Palma de Mallorca Airport',                        'Palma',              'Spain',                      27, 'L',  39.5517,   2.7388],
  ['LEAL', 'ALC', 'Alicante-Elche Airport',                           'Alicante',           'Spain',                     142, 'M',  38.2822,  -0.5582],
  ['LEBB', 'BIO', 'Bilbao Airport',                                   'Bilbao',             'Spain',                     138, 'M',  43.3011,  -2.9106],
  ['GCTS', 'TFS', 'Tenerife South Airport',                           'Tenerife',           'Spain',                     209, 'L',  28.0445, -16.5725],
  ['GCXO', 'TFN', 'Tenerife North Airport',                           'Tenerife',           'Spain',                    2076, 'M',  28.4827, -16.3415],
  ['GCLP', 'LPA', 'Gran Canaria Airport',                             'Las Palmas',         'Spain',                      78, 'L',  27.9319, -15.3866],
  ['GCRR', 'ACE', 'Lanzarote Airport',                                'Lanzarote',          'Spain',                      46, 'M',  28.9455, -13.6052],
  ['GCFV', 'FUE', 'Fuerteventura Airport',                            'Fuerteventura',      'Spain',                      85, 'M',  28.4497, -13.8638],
  ['LPPT', 'LIS', 'Lisbon Humberto Delgado Airport',                  'Lisbon',             'Portugal',                  374, 'L',  38.7813,  -9.1359],
  ['LPPR', 'OPO', 'Francisco de Sá Carneiro Airport',                 'Porto',              'Portugal',                  228, 'M',  41.2481,  -8.6814],
  ['LPFR', 'FAO', 'Faro Airport',                                     'Faro',               'Portugal',                   24, 'M',  37.0144,  -7.9659],
  ['LPMA', 'FNC', 'Madeira Airport',                                  'Funchal',            'Portugal',                  190, 'M',  32.6979, -16.7745],

  // ── Europe – Italy ────────────────────────────────────────────────────────
  ['LIRF', 'FCO', 'Leonardo da Vinci International Airport',          'Rome',               'Italy',                      14, 'L',  41.8003,  12.2389],
  ['LIMC', 'MXP', 'Milan Malpensa Airport',                           'Milan',              'Italy',                     768, 'L',  45.6306,   8.7231],
  ['LIME', 'BGY', 'Il Caravaggio International Airport',              'Bergamo',            'Italy',                     782, 'M',  45.6739,   9.7042],
  ['LIML', 'LIN', 'Milan Linate Airport',                             'Milan',              'Italy',                     353, 'M',  45.4453,   9.2767],
  ['LIPZ', 'VCE', 'Venice Marco Polo Airport',                        'Venice',             'Italy',                       7, 'M',  45.5053,  12.3519],
  ['LICC', 'CTA', 'Catania-Fontanarossa Airport',                     'Catania',            'Italy',                      39, 'M',  37.4668,  15.0664],
  ['LICJ', 'PMO', 'Falcone Borsellino Airport',                       'Palermo',            'Italy',                      65, 'M',  38.1760,  13.0910],
  ['LIRN', 'NAP', 'Naples International Airport',                     'Naples',             'Italy',                     294, 'M',  40.8860,  14.2908],
  ['LIBR', 'BRI', 'Bari Karol Wojtyła Airport',                       'Bari',               'Italy',                     177, 'M',  41.1389,  16.7606],
  ['LIPX', 'VRN', 'Verona Villafranca Airport',                       'Verona',             'Italy',                     239, 'M',  45.3957,  10.8886],
  ['LIRA', 'CIA', 'Ciampino Airport',                                 'Rome',               'Italy',                     427, 'M',  41.7994,  12.5950],

  // ── Europe – Greece ───────────────────────────────────────────────────────
  ['LGAV', 'ATH', 'Athens Eleftherios Venizelos Airport',             'Athens',             'Greece',                    308, 'L',  37.9364,  23.9445],
  ['LGTS', 'SKG', 'Thessaloniki Macedonia Airport',                   'Thessaloniki',       'Greece',                     22, 'M',  40.5197,  22.9709],
  ['LGKR', 'CFU', 'Corfu International Airport',                      'Corfu',              'Greece',                      6, 'M',  39.6019,  19.9117],
  ['LGRP', 'RHO', 'Rhodes International Airport',                     'Rhodes',             'Greece',                     17, 'M',  36.4054,  28.0862],
  ['LGMK', 'JMK', 'Mykonos Airport',                                  'Mykonos',            'Greece',                    405, 'S',  37.4352,  25.3481],
  ['LGSR', 'JTR', 'Santorini Airport',                                'Santorini',          'Greece',                    127, 'M',  36.3992,  25.4793],

  // ── Europe – Scandinavia ─────────────────────────────────────────────────
  ['ENGM', 'OSL', 'Oslo Gardermoen Airport',                          'Oslo',               'Norway',                    681, 'L',  60.1939,  11.1004],
  ['ESSA', 'ARN', 'Stockholm Arlanda Airport',                        'Stockholm',          'Sweden',                    137, 'L',  59.6519,  17.9186],
  ['ESGG', 'GOT', 'Gothenburg Landvetter Airport',                    'Gothenburg',         'Sweden',                    506, 'M',  57.6628,  12.2798],
  ['EFHK', 'HEL', 'Helsinki-Vantaa Airport',                          'Helsinki',           'Finland',                   179, 'L',  60.3172,  24.9633],
  ['EKCH', 'CPH', 'Copenhagen Airport',                               'Copenhagen',         'Denmark',                    17, 'L',  55.6181,  12.6561],
  ['BIKF', 'KEF', 'Keflavik International Airport',                   'Reykjavik',          'Iceland',                   170, 'L',  63.9850, -22.6056],

  // ── Europe – Eastern Europe ───────────────────────────────────────────────
  ['LKPR', 'PRG', 'Václav Havel Airport Prague',                      'Prague',             'Czech Republic',           1247, 'L',  50.1008,  14.2600],
  ['EPWA', 'WAW', 'Warsaw Chopin Airport',                            'Warsaw',             'Poland',                    362, 'L',  52.1657,  20.9671],
  ['EPKK', 'KRK', 'Kraków John Paul II Airport',                      'Kraków',             'Poland',                    791, 'M',  50.0777,  19.7848],
  ['LYBE', 'BEG', 'Belgrade Nikola Tesla Airport',                    'Belgrade',           'Serbia',                    335, 'M',  44.8184,  20.3091],
  ['LDZA', 'ZAG', 'Zagreb Airport',                                   'Zagreb',             'Croatia',                   351, 'M',  45.7429,  16.0688],
  ['LBSF', 'SOF', 'Sofia Airport',                                    'Sofia',              'Bulgaria',                 1742, 'M',  42.6967,  23.4114],
  ['LHBP', 'BUD', 'Budapest Ferenc Liszt Airport',                    'Budapest',           'Hungary',                   495, 'L',  47.4369,  19.2556],
  ['LROP', 'OTP', 'Henri Coandă International Airport',               'Bucharest',          'Romania',                   314, 'L',  44.5711,  26.0850],
  ['UKBB', 'KBP', 'Kyiv Boryspil International Airport',              'Kyiv',               'Ukraine',                   427, 'L',  50.3450,  30.8947],
  ['UUEE', 'SVO', 'Sheremetyevo International Airport',               'Moscow',             'Russia',                    622, 'L',  55.9726,  37.4146],
  ['UUDD', 'DME', 'Domodedovo International Airport',                 'Moscow',             'Russia',                    587, 'L',  55.4088,  37.9063],
  ['ULLI', 'LED', 'Pulkovo Airport',                                  'St. Petersburg',     'Russia',                     78, 'L',  59.8003,  30.2625],

  // ── Europe – Turkey ───────────────────────────────────────────────────────
  ['LTFM', 'IST', 'Istanbul Airport',                                 'Istanbul',           'Turkey',                    325, 'L',  41.2753,  28.7519],
  ['LTFJ', 'SAW', 'Istanbul Sabiha Gökçen Airport',                   'Istanbul',           'Turkey',                    312, 'M',  40.8983,  29.3092],
  ['LTAI', 'AYT', 'Antalya Airport',                                  'Antalya',            'Turkey',                    177, 'L',  36.8987,  30.7992],
  ['LTAC', 'ESB', 'Esenboğa International Airport',                   'Ankara',             'Turkey',                   3125, 'L',  40.1281,  32.9951],
  ['LTBS', 'DLM', 'Dalaman Airport',                                  'Dalaman',            'Turkey',                     20, 'M',  36.7131,  28.7925],
  ['LTBJ', 'ADB', 'Adnan Menderes Airport',                           'İzmir',              'Turkey',                    412, 'M',  38.2924,  27.1570],

  // ── North America – United States (major hubs) ───────────────────────────
  ['KLAX', 'LAX', 'Los Angeles International Airport',                'Los Angeles',        'United States',             125, 'L',  33.9425, -118.4081],
  ['KJFK', 'JFK', 'John F Kennedy International Airport',             'New York',           'United States',              13, 'L',  40.6413,  -73.7781],
  ['KORD', 'ORD', 'O\'Hare International Airport',                    'Chicago',            'United States',             672, 'L',  41.9742,  -87.9073],
  ['KATL', 'ATL', 'Hartsfield-Jackson Atlanta International Airport', 'Atlanta',            'United States',            1026, 'L',  33.6407,  -84.4277],
  ['KDFW', 'DFW', 'Dallas Fort Worth International Airport',          'Dallas',             'United States',             607, 'L',  32.8998,  -97.0403],
  ['KDEN', 'DEN', 'Denver International Airport',                     'Denver',             'United States',            5433, 'L',  39.8561, -104.6737],
  ['KSFO', 'SFO', 'San Francisco International Airport',              'San Francisco',      'United States',              13, 'L',  37.6213, -122.3790],
  ['KMIA', 'MIA', 'Miami International Airport',                      'Miami',              'United States',               8, 'L',  25.7959,  -80.2870],
  ['KBOS', 'BOS', 'Boston Logan International Airport',               'Boston',             'United States',              20, 'L',  42.3656,  -71.0096],
  ['KSEA', 'SEA', 'Seattle-Tacoma International Airport',             'Seattle',            'United States',             433, 'L',  47.4502, -122.3088],
  ['KIAD', 'IAD', 'Dulles International Airport',                     'Washington',         'United States',             313, 'L',  38.9445,  -77.4558],
  ['KDCA', 'DCA', 'Ronald Reagan Washington National Airport',        'Washington',         'United States',              15, 'M',  38.8521,  -77.0378],
  ['KEWR', 'EWR', 'Newark Liberty International Airport',             'Newark',             'United States',              18, 'L',  40.6925,  -74.1687],
  ['KLGA', 'LGA', 'LaGuardia Airport',                                'New York',           'United States',              22, 'M',  40.7772,  -73.8726],
  ['KPHL', 'PHL', 'Philadelphia International Airport',               'Philadelphia',       'United States',              36, 'L',  39.8719,  -75.2411],
  ['KLAS', 'LAS', 'Harry Reid International Airport',                 'Las Vegas',          'United States',            2181, 'L',  36.0840, -115.1537],
  ['KPHX', 'PHX', 'Phoenix Sky Harbor International Airport',         'Phoenix',            'United States',            1135, 'L',  33.4373, -112.0078],
  ['KIAH', 'IAH', 'George Bush Intercontinental Airport',             'Houston',            'United States',              97, 'L',  29.9844,  -95.3414],
  ['KHOU', 'HOU', 'William P. Hobby Airport',                         'Houston',            'United States',              46, 'M',  29.6454,  -95.2789],
  ['KMSP', 'MSP', 'Minneapolis-Saint Paul International Airport',     'Minneapolis',        'United States',             841, 'L',  44.8820,  -93.2218],
  ['KDTW', 'DTW', 'Detroit Metropolitan Wayne County Airport',        'Detroit',            'United States',             645, 'L',  42.2162,  -83.3554],
  ['KCLT', 'CLT', 'Charlotte Douglas International Airport',          'Charlotte',          'United States',             748, 'L',  35.2140,  -80.9431],
  ['KBWI', 'BWI', 'Baltimore/Washington International Airport',       'Baltimore',          'United States',             146, 'L',  39.1754,  -76.6683],
  ['KSLC', 'SLC', 'Salt Lake City International Airport',             'Salt Lake City',     'United States',            4227, 'L',  40.7884, -111.9778],
  ['KMCO', 'MCO', 'Orlando International Airport',                    'Orlando',            'United States',              96, 'L',  28.4294,  -81.3089],
  ['KTPA', 'TPA', 'Tampa International Airport',                      'Tampa',              'United States',              26, 'M',  27.9755,  -82.5332],
  ['KFLL', 'FLL', 'Fort Lauderdale-Hollywood International Airport',  'Fort Lauderdale',    'United States',              65, 'M',  26.0726,  -80.1527],
  ['KSAN', 'SAN', 'San Diego International Airport',                  'San Diego',          'United States',              17, 'M',  32.7338, -117.1933],
  ['KPDX', 'PDX', 'Portland International Airport',                   'Portland',           'United States',              31, 'M',  45.5887, -122.5975],
  ['KOAK', 'OAK', 'Metropolitan Oakland International Airport',       'Oakland',            'United States',               9, 'M',  37.7213, -122.2208],
  ['KSJC', 'SJC', 'Norman Y. Mineta San José International Airport',  'San Jose',           'United States',              62, 'M',  37.3626, -121.9290],
  ['KSMF', 'SMF', 'Sacramento International Airport',                 'Sacramento',         'United States',              27, 'M',  38.6954, -121.5908],
  ['KABQ', 'ABQ', 'Albuquerque International Sunport',                'Albuquerque',        'United States',            5355, 'M',  35.0402, -106.6090],
  ['KMEM', 'MEM', 'Memphis International Airport',                    'Memphis',            'United States',             341, 'M',  35.0424,  -89.9767],
  ['KBNA', 'BNA', 'Nashville International Airport',                  'Nashville',          'United States',             599, 'M',  36.1245,  -86.6782],
  ['KRDU', 'RDU', 'Raleigh-Durham International Airport',             'Raleigh',            'United States',             435, 'M',  35.8776,  -78.7875],
  ['KMCI', 'MCI', 'Kansas City International Airport',                'Kansas City',        'United States',            1026, 'M',  39.2976,  -94.7139],
  ['KAUS', 'AUS', 'Austin-Bergstrom International Airport',           'Austin',             'United States',             542, 'M',  30.1945,  -97.6699],
  ['KSAT', 'SAT', 'San Antonio International Airport',                'San Antonio',        'United States',             809, 'M',  29.5337,  -98.4698],
  ['KDAL', 'DAL', 'Dallas Love Field',                                'Dallas',             'United States',             487, 'M',  32.8473,  -96.8517],
  ['KSTL', 'STL', 'St. Louis Lambert International Airport',          'St. Louis',          'United States',             618, 'M',  38.7487,  -90.3700],
  ['KMSY', 'MSY', 'Louis Armstrong New Orleans International Airport','New Orleans',         'United States',               4, 'M',  29.9934,  -90.2580],

  // ── North America – United States (key charter airports) ─────────────────
  ['KTEB', 'TEB', 'Teterboro Airport',                                'Teterboro',          'United States',               9, 'S',  40.8500,  -74.0608],
  ['KVNY', 'VNY', 'Van Nuys Airport',                                 'Van Nuys',           'United States',             802, 'M',  34.2098, -118.4890],
  ['KHPN', 'HPN', 'Westchester County Airport',                       'White Plains',       'United States',             439, 'M',  41.0670,  -73.7076],
  ['KASE', 'ASE', 'Aspen Pitkin County Airport',                      'Aspen',              'United States',            7820, 'S',  39.2232, -106.8692],
  ['KPBI', 'PBI', 'Palm Beach International Airport',                 'Palm Beach',         'United States',              19, 'M',  26.6832,  -80.0956],
  ['KBUR', 'BUR', 'Hollywood Burbank Airport',                        'Burbank',            'United States',             778, 'M',  34.2007, -118.3590],
  ['KMDW', 'MDW', 'Chicago Midway International Airport',             'Chicago',            'United States',             620, 'M',  41.7868,  -87.7428],

  // ── North America – Canada ────────────────────────────────────────────────
  ['CYYZ', 'YYZ', 'Toronto Pearson International Airport',            'Toronto',            'Canada',                    569, 'L',  43.6772,  -79.6306],
  ['CYVR', 'YVR', 'Vancouver International Airport',                  'Vancouver',          'Canada',                      9, 'L',  49.1947, -123.1792],
  ['CYUL', 'YUL', 'Montréal-Pierre Elliott Trudeau International Airport', 'Montreal',      'Canada',                    118, 'L',  45.4706,  -73.7408],
  ['CYYC', 'YYC', 'Calgary International Airport',                    'Calgary',            'Canada',                   3557, 'M',  51.1314, -114.0100],
  ['CYEG', 'YEG', 'Edmonton International Airport',                   'Edmonton',           'Canada',                   2373, 'M',  53.3097, -113.5797],
  ['CYOW', 'YOW', 'Ottawa Macdonald-Cartier International Airport',   'Ottawa',             'Canada',                    374, 'M',  45.3225,  -75.6692],
  ['CYWG', 'YWG', 'Winnipeg James Armstrong Richardson Airport',      'Winnipeg',           'Canada',                    783, 'M',  49.9100,  -97.2399],
  ['CYHZ', 'YHZ', 'Halifax Stanfield International Airport',          'Halifax',            'Canada',                    477, 'M',  44.8808,  -63.5086],

  // ── North America – Mexico / Caribbean / Central America ─────────────────
  ['MMMX', 'MEX', 'Licenciado Benito Juárez International Airport',   'Mexico City',        'Mexico',                   7316, 'L',  19.4363,  -99.0721],
  ['MMUN', 'CUN', 'Cancún International Airport',                     'Cancún',             'Mexico',                     22, 'L',  21.0366,  -86.8770],
  ['MMGL', 'GDL', 'Miguel Hidalgo y Costilla International Airport',  'Guadalajara',        'Mexico',                   5016, 'M',  20.5218, -103.3110],
  ['MMMD', 'MID', 'Manuel Crescencio Rejón International Airport',    'Mérida',             'Mexico',                     38, 'M',  20.9370,  -89.6577],
  ['TJSJ', 'SJU', 'Luis Muñoz Marín International Airport',           'San Juan',           'Puerto Rico',                 9, 'M',  18.4394,  -66.0018],
  ['MDSD', 'SDQ', 'Las Américas International Airport',               'Santo Domingo',      'Dominican Republic',         59, 'M',  18.4297,  -69.6689],
  ['MYNN', 'NAS', 'Lynden Pindling International Airport',            'Nassau',             'Bahamas',                    16, 'M',  25.0390,  -77.4662],
  ['MBPV', 'PLS', 'Providenciales International Airport',             'Providenciales',     'Turks and Caicos',           15, 'S',  21.7736,  -72.2659],
  ['MROC', 'SJO', 'Juan Santamaría International Airport',            'San José',           'Costa Rica',               3021, 'M',   9.9938,  -84.2088],
  ['MPTO', 'PTY', 'Tocumen International Airport',                    'Panama City',        'Panama',                    135, 'L',   9.0714,  -79.3835],

  // ── South America ─────────────────────────────────────────────────────────
  ['SAEZ', 'EZE', 'Ministro Pistarini International Airport',         'Buenos Aires',       'Argentina',                  67, 'L', -34.8222,  -58.5358],
  ['SABE', 'AEP', 'Jorge Newbery Airfield',                           'Buenos Aires',       'Argentina',                  18, 'M', -34.5592,  -58.4156],
  ['SBGR', 'GRU', 'São Paulo / Guarulhos International Airport',      'São Paulo',          'Brazil',                   2459, 'L', -23.4356,  -46.4731],
  ['SBSP', 'CGH', 'Congonhas Airport',                                'São Paulo',          'Brazil',                   2631, 'M', -23.6261,  -46.6564],
  ['SBGL', 'GIG', 'Rio de Janeiro / Galeão International Airport',    'Rio de Janeiro',     'Brazil',                     28, 'L', -22.8099,  -43.2505],
  ['SBRJ', 'SDU', 'Santos Dumont Airport',                            'Rio de Janeiro',     'Brazil',                     11, 'M', -22.9105,  -43.1631],
  ['SBBR', 'BSB', 'Brasília International Airport',                   'Brasília',           'Brazil',                   3497, 'L', -15.8712,  -47.9186],
  ['SBPA', 'POA', 'Porto Alegre International Airport',               'Porto Alegre',       'Brazil',                     10, 'M', -29.9944,  -51.1714],
  ['SCEL', 'SCL', 'Arturo Merino Benítez International Airport',      'Santiago',           'Chile',                    1555, 'L', -33.3930,  -70.7858],
  ['SPJC', 'LIM', 'Jorge Chávez International Airport',               'Lima',               'Peru',                      113, 'L', -12.0219,  -77.1143],
  ['SKBO', 'BOG', 'El Dorado International Airport',                  'Bogotá',             'Colombia',                 8361, 'L',   4.7016,  -74.1469],
  ['SEQM', 'UIO', 'Mariscal Sucre International Airport',             'Quito',              'Ecuador',                  7841, 'L',  -0.1292,  -78.3575],
  ['SVMI', 'CCS', 'Simón Bolívar International Airport',              'Caracas',            'Venezuela',                 234, 'M',  10.6011,  -66.9913],
  ['SUAA', 'MVD', 'Carrasco International Airport',                   'Montevideo',         'Uruguay',                   108, 'M', -34.8384,  -56.0308],
  ['SGAS', 'ASU', 'Silvio Pettirossi International Airport',          'Asunción',           'Paraguay',                  292, 'M', -25.2400,  -57.5192],

  // ── Asia – China ─────────────────────────────────────────────────────────
  ['ZSPD', 'PVG', 'Shanghai Pudong International Airport',            'Shanghai',           'China',                      13, 'L',  31.1434, 121.8052],
  ['ZSSS', 'SHA', 'Shanghai Hongqiao International Airport',          'Shanghai',           'China',                      10, 'L',  31.1979, 121.3362],
  ['ZBAA', 'PEK', 'Beijing Capital International Airport',            'Beijing',            'China',                     116, 'L',  40.0801, 116.5846],
  ['ZBAD', 'PKX', 'Beijing Daxing International Airport',             'Beijing',            'China',                      98, 'L',  39.5095, 116.4105],
  ['ZGGG', 'CAN', 'Guangzhou Baiyun International Airport',           'Guangzhou',          'China',                      50, 'L',  23.3924, 113.2988],
  ['ZGSZ', 'SZX', 'Shenzhen Bao\'an International Airport',          'Shenzhen',           'China',                      13, 'L',  22.6393, 113.8108],
  ['ZUUU', 'CTU', 'Chengdu Shuangliu International Airport',          'Chengdu',            'China',                    1625, 'L',  30.5785, 103.9468],

  // ── Asia – Japan ─────────────────────────────────────────────────────────
  ['RJTT', 'HND', 'Tokyo Haneda Airport',                             'Tokyo',              'Japan',                      35, 'L',  35.5493, 139.7798],
  ['RJAA', 'NRT', 'Narita International Airport',                     'Tokyo',              'Japan',                     141, 'L',  35.7648, 140.3864],
  ['RJOO', 'ITM', 'Osaka Itami Airport',                              'Osaka',              'Japan',                      50, 'L',  34.7847, 135.4381],
  ['RJBB', 'KIX', 'Kansai International Airport',                     'Osaka',              'Japan',                      26, 'L',  34.4272, 135.2440],
  ['RJCC', 'CTS', 'New Chitose Airport',                              'Sapporo',            'Japan',                      82, 'L',  42.7752, 141.6922],
  ['RJFF', 'FUK', 'Fukuoka Airport',                                  'Fukuoka',            'Japan',                      32, 'M',  33.5858, 130.4511],

  // ── Asia – South Korea ───────────────────────────────────────────────────
  ['RKSI', 'ICN', 'Incheon International Airport',                    'Seoul',              'South Korea',                23, 'L',  37.4602, 126.4407],
  ['RKSS', 'GMP', 'Gimpo International Airport',                      'Seoul',              'South Korea',                58, 'M',  37.5583, 126.7906],
  ['RKPK', 'PUS', 'Gimhae International Airport',                     'Busan',              'South Korea',                 6, 'M',  35.1795, 128.9382],

  // ── Asia – Southeast ─────────────────────────────────────────────────────
  ['WSSS', 'SIN', 'Singapore Changi Airport',                         'Singapore',          'Singapore',                  22, 'L',   1.3644, 103.9915],
  ['VTBS', 'BKK', 'Suvarnabhumi Airport',                             'Bangkok',            'Thailand',                    5, 'L',  13.6900, 100.7501],
  ['VTBD', 'DMK', 'Don Mueang International Airport',                 'Bangkok',            'Thailand',                    9, 'M',  13.9126, 100.6067],
  ['VTCC', 'CNX', 'Chiang Mai International Airport',                 'Chiang Mai',         'Thailand',                 1036, 'M',  18.7668,  98.9628],
  ['WMKK', 'KUL', 'Kuala Lumpur International Airport',               'Kuala Lumpur',       'Malaysia',                   69, 'L',   2.7456, 101.7099],
  ['WBKK', 'BKI', 'Kota Kinabalu International Airport',              'Kota Kinabalu',      'Malaysia',                    9, 'M',   5.9372, 116.0508],
  ['RPLL', 'MNL', 'Ninoy Aquino International Airport',               'Manila',             'Philippines',                75, 'L',  14.5086, 121.0196],
  ['WIII', 'CGK', 'Soekarno-Hatta International Airport',             'Jakarta',            'Indonesia',                  34, 'L',  -6.1256, 106.6558],
  ['WARR', 'SUB', 'Juanda International Airport',                     'Surabaya',           'Indonesia',                   9, 'M',  -7.3798, 112.7869],
  ['VVTS', 'SGN', 'Tan Son Nhat International Airport',               'Ho Chi Minh City',   'Vietnam',                    33, 'L',  10.8188, 106.6520],
  ['VVNB', 'HAN', 'Noi Bai International Airport',                    'Hanoi',              'Vietnam',                    39, 'L',  21.2212, 105.8072],
  ['VYYY', 'RGN', 'Yangon International Airport',                     'Yangon',             'Myanmar',                   109, 'L',  16.9073,  96.1332],

  // ── Asia – South ─────────────────────────────────────────────────────────
  ['VIDP', 'DEL', 'Indira Gandhi International Airport',              'Delhi',              'India',                     777, 'L',  28.5665,  77.1031],
  ['VABB', 'BOM', 'Chhatrapati Shivaji Maharaj International Airport','Mumbai',             'India',                      37, 'L',  19.0896,  72.8656],
  ['VOMM', 'MAA', 'Chennai International Airport',                    'Chennai',            'India',                      52, 'L',  12.9900,  80.1693],
  ['VOBL', 'BLR', 'Kempegowda International Airport',                 'Bengaluru',          'India',                    3007, 'L',  13.1986,  77.7063],
  ['VOCI', 'COK', 'Cochin International Airport',                     'Kochi',              'India',                      26, 'M',  10.1520,  76.3919],
  ['VOHY', 'HYD', 'Rajiv Gandhi International Airport',               'Hyderabad',          'India',                    1742, 'L',  17.2313,  78.4298],
  ['VAAH', 'AMD', 'Sardar Vallabhbhai Patel International Airport',   'Ahmedabad',          'India',                     189, 'M',  23.0772,  72.6347],
  ['VGHS', 'DAC', 'Hazrat Shahjalal International Airport',           'Dhaka',              'Bangladesh',                 30, 'L',  23.8433,  90.3979],
  ['VCBI', 'CMB', 'Bandaranaike International Airport',               'Colombo',            'Sri Lanka',                  30, 'L',   7.1808,  79.8841],

  // ── Asia – Pakistan / Central ────────────────────────────────────────────
  ['OPKC', 'KHI', 'Jinnah International Airport',                     'Karachi',            'Pakistan',                  100, 'L',  24.9065,  67.1608],
  ['OPIS', 'ISB', 'New Islamabad International Airport',              'Islamabad',          'Pakistan',                 1668, 'L',  33.5607,  72.8559],
  ['OPLH', 'LHE', 'Allama Iqbal International Airport',               'Lahore',             'Pakistan',                  712, 'L',  31.5216,  74.4036],
  ['UAAA', 'ALA', 'Almaty International Airport',                     'Almaty',             'Kazakhstan',               2234, 'L',  43.3521,  77.0405],

  // ── Africa – North ────────────────────────────────────────────────────────
  ['DTTA', 'TUN', 'Tunis-Carthage International Airport',             'Tunis',              'Tunisia',                    22, 'L',  36.8510,  10.2272],
  ['DAAG', 'ALG', 'Houari Boumediene Airport',                        'Algiers',            'Algeria',                    82, 'L',  36.6910,   3.2154],
  ['GMMN', 'CMN', 'Mohammed V International Airport',                 'Casablanca',         'Morocco',                   656, 'L',  33.3675,  -7.5900],
  ['GMME', 'RBA', 'Rabat-Salé Airport',                               'Rabat',              'Morocco',                   276, 'M',  34.0515,  -6.7515],
  ['GMMX', 'RAK', 'Marrakesh Menara Airport',                         'Marrakesh',          'Morocco',                  1545, 'M',  31.6069,  -8.0363],
  ['HSSS', 'KRT', 'Khartoum International Airport',                   'Khartoum',           'Sudan',                    1261, 'M',  15.5895,  32.5532],

  // ── Africa – Sub-Saharan ──────────────────────────────────────────────────
  ['FAOR', 'JNB', 'O.R. Tambo International Airport',                 'Johannesburg',       'South Africa',             5557, 'L', -26.1392,  28.2460],
  ['FACT', 'CPT', 'Cape Town International Airport',                  'Cape Town',          'South Africa',              151, 'L', -33.9649,  18.6017],
  ['FALE', 'DUR', 'King Shaka International Airport',                 'Durban',             'South Africa',              295, 'L', -29.6144,  31.1197],
  ['FALA', 'HLA', 'Lanseria International Airport',                   'Johannesburg',       'South Africa',             4518, 'M', -25.9385,  27.9261],
  ['DNMM', 'LOS', 'Murtala Muhammed International Airport',           'Lagos',              'Nigeria',                   135, 'L',   6.5774,   3.3212],
  ['DNAS', 'ABV', 'Nnamdi Azikiwe International Airport',             'Abuja',              'Nigeria',                  1123, 'M',   9.0068,   7.2631],
  ['HKJK', 'NBO', 'Jomo Kenyatta International Airport',              'Nairobi',            'Kenya',                    5327, 'L',  -1.3192,  36.9275],
  ['HTDA', 'DAR', 'Julius Nyerere International Airport',             'Dar es Salaam',      'Tanzania',                  182, 'L',  -6.8781,  39.2026],
  ['HUEN', 'EBB', 'Entebbe International Airport',                    'Entebbe',            'Uganda',                   3782, 'L',   0.0424,  32.4435],
  ['HAAB', 'ADD', 'Addis Ababa Bole International Airport',           'Addis Ababa',        'Ethiopia',                 7625, 'L',   8.9779,  38.7993],
  ['DIAP', 'ABJ', 'Félix-Houphouët-Boigny International Airport',     'Abidjan',            'Ivory Coast',                19, 'L',   5.2614,  -3.9263],
  ['DGAA', 'ACC', 'Kotoka International Airport',                     'Accra',              'Ghana',                     205, 'L',   5.6052,  -0.1668],
  ['GOBD', 'DSS', 'Blaise Diagne International Airport',              'Dakar',              'Senegal',                    89, 'L',  14.6706, -17.0736],
  ['FBSK', 'GBE', 'Sir Seretse Khama International Airport',          'Gaborone',           'Botswana',                 3299, 'M', -24.5552,  25.9182],
  ['FVHH', 'HRE', 'Robert Gabriel Mugabe International Airport',      'Harare',             'Zimbabwe',                 4887, 'M', -17.9318,  31.0928],
  ['FMMI', 'TNR', 'Ivato International Airport',                      'Antananarivo',       'Madagascar',               4198, 'L', -18.7969,  47.4788],

  // ── Oceania ───────────────────────────────────────────────────────────────
  ['YSSY', 'SYD', 'Sydney Kingsford Smith Airport',                   'Sydney',             'Australia',                  21, 'L', -33.9399, 151.1753],
  ['YMML', 'MEL', 'Melbourne Airport',                                'Melbourne',          'Australia',                 434, 'L', -37.6690, 144.8410],
  ['YBBN', 'BNE', 'Brisbane Airport',                                 'Brisbane',           'Australia',                  13, 'L', -27.3842, 153.1175],
  ['YPER', 'PER', 'Perth Airport',                                    'Perth',              'Australia',                  67, 'L', -31.9403, 115.9672],
  ['YPAD', 'ADL', 'Adelaide Airport',                                 'Adelaide',           'Australia',                  20, 'L', -34.9450, 138.5306],
  ['NZAA', 'AKL', 'Auckland Airport',                                 'Auckland',           'New Zealand',                23, 'L', -37.0082, 174.7917],
  ['NZCH', 'CHC', 'Christchurch International Airport',               'Christchurch',       'New Zealand',               123, 'M', -43.4894, 172.5322],
  ['NZWN', 'WLG', 'Wellington International Airport',                 'Wellington',         'New Zealand',                41, 'M', -41.3272, 174.8050],
  ['NFFN', 'NAN', 'Nadi International Airport',                       'Nadi',               'Fiji',                       59, 'M', -17.7554, 177.4432],
  ['NTAA', 'PPT', 'Fa\'a\'ā International Airport',                   'Papeete',            'French Polynesia',            5, 'M', -17.5534,-149.6063],
]

const TYPE_MAP: Record<string, Airport['type']> = {
  L: 'large',
  M: 'medium',
  S: 'small',
}

export const AIRPORTS: Airport[] = RAW.map(
  ([icao, iata, name, city, country, elevation, t, lat, lon]) => ({
    icao,
    iata,
    name,
    city,
    country,
    elevation,
    type: TYPE_MAP[t] ?? 'medium',
    lat,
    lon,
  }),
)
