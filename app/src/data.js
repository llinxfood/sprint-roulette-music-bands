// Sprint Roulette — themed decks. Pick a deck, spin, get a name.
// `hint` se usa para buscar una imagen representativa en Wikipedia.
export const decks = [
  {
    id: 'bands', label: 'Music Bands', icon: '🎸', hint: 'band',
    items: ["The Beatles","Pink Floyd","Led Zeppelin","AC/DC","The Rolling Stones","Nirvana","Metallica","Guns N' Roses","U2","The Police","Dire Straits","Aerosmith","Bon Jovi","The Who","The Doors","Eagles","Fleetwood Mac","Pearl Jam","Black Sabbath","Deep Purple","Iron Maiden","Scorpions","Red Hot Chili Peppers","Foo Fighters","Green Day","Blink-182","Linkin Park","System of a Down","Rage Against the Machine","Coldplay","Radiohead","Oasis","Blur","Muse","Arctic Monkeys","The Killers","Arcade Fire","Gorillaz","Daft Punk","Depeche Mode","The Cure","Tame Impala","Imagine Dragons","Maroon 5","OneRepublic","ABBA","Bee Gees","Earth, Wind & Fire","Florence + The Machine","Two Door Cinema Club","Phoenix","The Strokes","Vampire Weekend","Foster the People","MGMT","The 1975","alt-J","Bon Iver","The xx","Glass Animals","Cage the Elephant","Modest Mouse","Interpol","The National","Franz Ferdinand","Bloc Party","Kings of Leon","The Shins","Death Cab for Cutie","Vance Joy","Hozier","Mac DeMarco","Beach House","Wolf Alice","The Last Shadow Puppets","Yeah Yeah Yeahs","Cigarettes After Sex","Fontaines D.C.","Idles","King Gizzard & the Lizard Wizard","Spoon","Of Monsters and Men","Milky Chance","Khruangbin","Ramones","The Clash","Sex Pistols","Bad Religion","NOFX","The Offspring","Rancid","Dropkick Murphys","Pennywise","Social Distortion","Misfits","Dead Kennedys","Buzzcocks","The Stooges","Sum 41","Anti-Flag","Pulley","Lagwagon","Me First and the Gimme Gimmes","Carolina Durante","Hinds","Cariño","Rufus T. Firefly","Viva Suecia","Second","Mclan","Triángulo de Amor Bizarro","Delorean","Nudozurdo","Standstill","La Habitación Roja","Mucho","Novedades Carminha","Biznaga","Ginebras","Shego","Repion","Maria Jose Llergo","Mujeres","Facto Delafe y las Flores Azules","Estopa","Héroes del Silencio","Vetusta Morla","Love of Lesbian","Amaral","Mecano","Fito & Fitipaldis","La Oreja de Van Gogh","Extremoduro","Hombres G","El Canto del Loco","Marea","Los Planetas","Sidonie","Dorian","Izal","Lori Meyers","La Casa Azul","Sober","Mägo de Oz","Jarabe de Palo","Celtas Cortos","Los Secretos","Duncan Dhu","Radio Futura","La Polla Records","Ska-P","Rosendo","Barricada","BTS","BLACKPINK","TWICE","Stray Kids","SEVENTEEN","EXO","Red Velvet","NewJeans","ATEEZ","ENHYPEN","Girls' Generation","Big Bang","TXT","(G)I-DLE","ITZY","aespa","NCT 127","MAMAMOO"],
  },
  {
    id: 'cars', label: 'Car Models', icon: '🏎️', hint: 'car',
    colors: ['#c0392b', '#2c3e50', '#566573', '#e67e22', '#922b21', '#1c2833'],
    items: ['Mustang','Corvette','Countach','Testarossa','Miura','Diablo','Carrera','Cayman','Defender','Wrangler','Beetle','Supra','Skyline','Impreza','Charger','Camaro','Challenger','Stratos','Integrale','Quattro','Espada','Daytona','Roadster','Veyron','Huracán','Aventador','Gallardo','Murciélago','GT-R','RX-7','Miata','F40','458 Italia','488 GTB','DB5','DB11','Vantage','Continental','Phantom','Panamera','Macan','Bronco','Land Cruiser','Golf GTI','Type R','Model S','Cybertruck','Mini Cooper','Esprit','Elise','Mulsanne','Vanquish','911 Turbo','Huayra'],
  },
  {
    id: 'toys90', label: "'90s Toys", icon: '🧸', hint: 'toy',
    colors: ['#ff3fa4', '#00b4d8', '#8338ec', '#ff6b35', '#3a86ff', '#06d6a0'],
    items: ['Tamagotchi','Furby','Game Boy','Beanie Baby','Pog','Polly Pocket','Super Soaker','Buzz Lightyear','Tickle Me Elmo','Yo-Yo','Slinky','Lego','Nerf','Skip-It','Pokémon','Sky Dancer','Bop It','Etch A Sketch','Stretch Armstrong','Troll Doll','Mr. Potato Head','Hot Wheels','Razor Scooter','Spirograph','Gak','Moon Shoes','Creepy Crawlers','Easy-Bake Oven','View-Master','Lite-Brite','Operation','Simon','Speak & Spell','Koosh','Micro Machines','Talkboy','Mighty Max','Tech Deck','Power Rangers','Teddy Ruxpin',"K'Nex",'Crossfire','Pretty Pretty Princess','Dream Phone','Mouse Trap','Hungry Hippos','Lincoln Logs','Tinkertoy','Play-Doh'],
  },
  {
    id: 'capitals', label: 'World Capitals', icon: '🌍', hint: 'capital city',
    colors: ['#2a9d8f', '#264653', '#457b9d', '#e76f51', '#1d3557', '#6a994e'],
    items: ['Tokyo','Reykjavik','Nairobi','Lima','Oslo','Cairo','Hanoi','Lisbon','Vienna','Helsinki','Ottawa','Canberra','Brasília','Wellington','Athens','Dublin','Prague','Budapest','Santiago','Bangkok','Amman','Kigali','Tallinn','Quito','Madrid','Paris','Rome','Berlin','Stockholm','Copenhagen','Warsaw','Bucharest','Belgrade','Zagreb','Bratislava','Riga','Vilnius','Bern','Brussels','Amsterdam','Seoul','Beijing','Jakarta','Manila','Kathmandu','Colombo','Ulaanbaatar','Astana','Tbilisi','Yerevan','Baku','Tehran','Rabat','Accra','Dakar','Addis Ababa','Havana','Bogotá','Buenos Aires','Montevideo'],
  },
  {
    id: 'movies', label: 'Movies', icon: '🎬', hint: 'film',
    colors: ['#7b1113', '#1b1b2f', '#b8860b', '#2c2c44', '#5c0a14', '#3a3a5a'],
    items: ['Inception','Matrix','Interstellar','Gladiator','Casablanca','Goodfellas','Whiplash','Parasite','Alien','Akira','Metropolis','Amélie','Drive','Dune','Arrival','Memento','Coco','Up','Spirited Away','Blade Runner','Jaws','Fargo','Rashomon','Brazil','Pulp Fiction','The Godfather','Vertigo','Psycho','Se7en','Fight Club','Oldboy','Chinatown','Apocalypse Now','Taxi Driver','The Shining','2001: A Space Odyssey','Citizen Kane','La La Land','Her','Joker','Tenet','Sicario','No Country for Old Men','There Will Be Blood','The Dark Knight','Heat','Mad Max','WALL·E','Ratatouille','Toy Story'],
  },
  {
    id: 'books', label: 'Books', icon: '📚', hint: 'novel',
    colors: ['#6f4e37', '#2d4739', '#7b2d26', '#4a3f35', '#3e5641', '#8a5a44'],
    items: ['Dune','1984','Hyperion','Foundation','Neuromancer','Fahrenheit 451','Solaris','Frankenstein','Dracula','Ulysses','Moby Dick','Catch-22','Slaughterhouse-Five','Snow Crash','Beloved','Middlemarch','Persepolis','Lolita','Dubliners','Cosmos','Sapiens','Watchmen','Kindred','Recursion','The Hobbit','Brave New World','The Road','Blindness','Never Let Me Go','A Wizard of Earthsea','American Gods','Good Omens','House of Leaves','Cloud Atlas','The Name of the Wind','Mistborn','The Three-Body Problem','Annihilation','Station Eleven','Project Hail Mary','Klara and the Sun','Pride and Prejudice','Crime and Punishment','The Stranger','One Hundred Years of Solitude','The Bell Jar','Slaughterhouse','Dune Messiah'],
  },
  {
    id: 'games', label: 'Retro Games', icon: '🎮', hint: 'video game',
    colors: ['#2121de', '#ffcc00', '#e1162c', '#ff9bce', '#00c8e0', '#ff8c00'],
    items: ['Tetris','Pac-Man','Doom','Zelda','Metroid','Sonic','Mega Man','Castlevania','Pong','Galaga','Donkey Kong','Street Fighter','Mortal Kombat','Contra','Pitfall','Asteroids','Centipede','Bomberman','Frogger','Tron','Gauntlet','Defender','Q*bert','Dig Dug','Space Invaders','Out Run','Bubble Bobble','Arkanoid','Joust','Spy Hunter','Paperboy','Double Dragon','Final Fight','Golden Axe','R-Type','Gradius','Ghosts ’n Goblins','Punch-Out','Excitebike','Duck Hunt','Missile Command','Tempest','Breakout','Dragon’s Lair','Ms. Pac-Man','Burgertime','Elevator Action','Rampage'],
  },
  {
    id: 'myth', label: 'Greek Myth', icon: '🏛️', hint: 'Greek mythology',
    colors: ['#b5862b', '#2c3e6b', '#9c6b3f', '#3d4a6b', '#7a5c2e', '#22304f'],
    items: ['Zeus','Athena','Apollo','Artemis','Hermes','Poseidon','Hades','Ares','Hera','Hephaestus','Dionysus','Atlas','Prometheus','Icarus','Perseus','Theseus','Achilles','Odysseus','Medusa','Hydra','Cerberus','Pegasus','Chimera','Phoenix','Cronus','Gaia','Helios','Selene','Eos','Nike','Pan','Eros','Persephone','Demeter','Hestia','Nemesis','Hypnos','Charon','Minotaur','Cyclops','Siren','Sphinx','Centaur','Triton','Narcissus','Orpheus','Heracles','Hecate'],
  },
  {
    id: 'stars', label: 'Constellations', icon: '✨', hint: 'constellation',
    colors: ['#3a0ca3', '#4361ee', '#7209b7', '#4895ef', '#3f37c9', '#560bad'],
    items: ['Orion','Lyra','Cassiopeia','Andromeda','Draco','Pegasus','Phoenix','Aquila','Cygnus','Vega','Sirius','Polaris','Centaurus','Perseus','Hercules','Pavo','Corvus','Lupus','Carina','Hydra','Auriga','Cetus','Pyxis','Aries','Leo','Taurus','Gemini','Cancer','Virgo','Libra','Scorpius','Sagittarius','Capricornus','Aquarius','Pisces','Ursa Major','Ursa Minor','Boötes','Ophiuchus','Crux','Vela','Puppis','Monoceros','Lepus','Delphinus','Lacerta','Lynx','Triangulum'],
  },
  {
    id: 'volcanoes', label: 'Volcanoes', icon: '🌋', hint: 'volcano',
    colors: ['#9b1d0f', '#e25822', '#f5811f', '#5a1a0a', '#c43e1c', '#7a2410'],
    items: ['Vesuvius','Etna','Krakatoa','Mount Fuji','Kilimanjaro','Stromboli','Cotopaxi','Pinatubo','Hekla','Eyjafjallajökull','Mauna Loa','Erebus','Teide','Popocatépetl','Tambora','Santorini','Ruapehu','Sakurajima','Nyiragongo','Taal','Mount Pelée','Mount Rainier','Mount Shasta','Vulcano','Kilauea','Mount St. Helens','Mount Hood','Mount Baker','Yellowstone','Crater Lake','Villarrica','Calbuco','Chaitén','Lascar','El Misti','Nevado del Ruiz','Galeras','Arenal','Poás','Fuego','Pacaya','Colima','Paricutín','Aso','Unzen','Ontake','Merapi','Bromo','Semeru','Agung','Rinjani','Mayon','Whakaari','Tongariro','Erta Ale','Ol Doinyo Lengai','Fogo','Katla','Grímsvötn','Askja'],
  },
]

export const deckById = id => decks.find(d => d.id === id) || decks[0]

// Enlace externo opcional según la baraja (sin API/claves).
// IDs de IMDb para enlace directo a la ficha de cada peli.
const IMDB_IDS = {
  'Inception': 'tt1375666', 'Matrix': 'tt0133093', 'Interstellar': 'tt0816692',
  'Gladiator': 'tt0172495', 'Casablanca': 'tt0034583', 'Goodfellas': 'tt0099685',
  'Whiplash': 'tt2582802', 'Parasite': 'tt6751668', 'Alien': 'tt0078748',
  'Akira': 'tt0094625', 'Metropolis': 'tt0017136', 'Amélie': 'tt0211915',
  'Drive': 'tt0780504', 'Dune': 'tt1160419', 'Arrival': 'tt2543164',
  'Memento': 'tt0209144', 'Coco': 'tt2380307', 'Up': 'tt1049413',
  'Spirited Away': 'tt0245429', 'Blade Runner': 'tt0083658', 'Jaws': 'tt0073195',
  'Fargo': 'tt0116282', 'Rashomon': 'tt0042876', 'Brazil': 'tt0088846',
  'Pulp Fiction': 'tt0110912', 'The Godfather': 'tt0068646', 'Vertigo': 'tt0052357',
  'Psycho': 'tt0054215', 'Se7en': 'tt0114369', 'Fight Club': 'tt0137523',
  'Oldboy': 'tt0364569', 'Chinatown': 'tt0071315', 'Apocalypse Now': 'tt0078788',
  'Taxi Driver': 'tt0075314', 'The Shining': 'tt0081505', '2001: A Space Odyssey': 'tt0062622',
  'Citizen Kane': 'tt0033467', 'La La Land': 'tt3783958', 'Her': 'tt1798709',
  'Joker': 'tt7286456', 'Tenet': 'tt6723592', 'Sicario': 'tt3397884',
  'No Country for Old Men': 'tt0477348', 'There Will Be Blood': 'tt0469494',
  'The Dark Knight': 'tt0468569', 'Heat': 'tt0113277', 'Mad Max': 'tt0079501',
  'WALL·E': 'tt0910970', 'Ratatouille': 'tt0382932', 'Toy Story': 'tt0114709',
}

export function externalLink(deckId, item) {
  if (deckId === 'bands')
    return { kind: 'spotify', label: 'Open in Spotify', href: `https://open.spotify.com/search/${encodeURIComponent(item)}/artists` }
  if (deckId === 'movies') {
    const id = IMDB_IDS[item]
    const href = id ? `https://www.imdb.com/title/${id}/` : `https://www.imdb.com/find/?q=${encodeURIComponent(item)}&s=tt`
    return { kind: 'imdb', label: 'View on IMDb', href }
  }
  if (deckId === 'books')
    return { kind: 'goodreads', label: 'Find on Goodreads', href: `https://www.goodreads.com/search?q=${encodeURIComponent(item)}` }
  if (deckId === 'capitals')
    return { kind: 'maps', label: 'Open in Maps', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item)}` }
  // resto de barajas → Wikipedia (con la pista para desambiguar)
  const hint = (deckById(deckId).hint || '').trim()
  return { kind: 'wikipedia', label: 'Read on Wikipedia', href: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent((item + ' ' + hint).trim())}` }
}

// Imagen desde Wikipedia (sin clave, con CORS).
async function wikiImage(query, signal) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=520`
  try {
    const res = await fetch(url, { signal })
    const data = await res.json()
    const pages = data?.query?.pages
    if (!pages) return null
    return Object.values(pages)[0]?.thumbnail?.source || null
  } catch { return null }
}

// iTunes (gratis, con CORS): busca canciones POR ARTISTA → portada correcta + preview de 30s.
async function itunesMedia(term, signal) {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&attribute=artistTerm&limit=6`
    const res = await fetch(url, { signal })
    const data = await res.json()
    const list = data?.results || []
    const r = list.find(x => x.previewUrl) || list[0]
    if (!r) return null
    return {
      image: (r.artworkUrl100 || '').replace('100x100bb', '600x600bb') || null,
      preview: r.previewUrl || null,
      track: r.trackName || null,
      artist: r.artistName || null,
    }
  } catch { return null }
}

// Media del resultado según la baraja: { image, preview?, track? }
export async function fetchMedia(item, deck, signal) {
  if (deck.id === 'bands') {
    const m = await itunesMedia(item, signal)
    if (m && m.image) return m
  }
  const image = await wikiImage(`${item} ${deck.hint || ''}`.trim(), signal)
  return { image }
}
