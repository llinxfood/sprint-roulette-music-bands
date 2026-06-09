// Sprint Roulette — themed decks. Pick a deck, spin, get a name.
// `hint` se usa para buscar una imagen representativa en Wikipedia.
export const decks = [
  {
    id: 'bands', label: 'Music Bands', icon: '🎸', hint: 'band',
    items: ["The Beatles","Pink Floyd","Led Zeppelin","AC/DC","The Rolling Stones","Nirvana","Metallica","Guns N' Roses","U2","The Police","Dire Straits","Aerosmith","Bon Jovi","The Who","The Doors","Eagles","Fleetwood Mac","Pearl Jam","Black Sabbath","Deep Purple","Iron Maiden","Scorpions","Red Hot Chili Peppers","Foo Fighters","Green Day","Blink-182","Linkin Park","System of a Down","Rage Against the Machine","Coldplay","Radiohead","Oasis","Blur","Muse","Arctic Monkeys","The Killers","Arcade Fire","Gorillaz","Daft Punk","Depeche Mode","The Cure","Tame Impala","Imagine Dragons","Maroon 5","OneRepublic","ABBA","Bee Gees","Earth, Wind & Fire","Florence + The Machine","Two Door Cinema Club","Phoenix","The Strokes","Vampire Weekend","Foster the People","MGMT","The 1975","alt-J","Bon Iver","The xx","Glass Animals","Cage the Elephant","Modest Mouse","Interpol","The National","Franz Ferdinand","Bloc Party","Kings of Leon","The Shins","Death Cab for Cutie","Vance Joy","Hozier","Mac DeMarco","Beach House","Wolf Alice","The Last Shadow Puppets","Yeah Yeah Yeahs","Cigarettes After Sex","Fontaines D.C.","Idles","King Gizzard & the Lizard Wizard","Spoon","Of Monsters and Men","Milky Chance","Khruangbin","Ramones","The Clash","Sex Pistols","Bad Religion","NOFX","The Offspring","Rancid","Dropkick Murphys","Pennywise","Social Distortion","Misfits","Dead Kennedys","Buzzcocks","The Stooges","Sum 41","Anti-Flag","Pulley","Lagwagon","Me First and the Gimme Gimmes","Carolina Durante","Hinds","Cariño","Rufus T. Firefly","Viva Suecia","Second","Mclan","Triángulo de Amor Bizarro","Delorean","Nudozurdo","Standstill","La Habitación Roja","Mucho","Novedades Carminha","Biznaga","Ginebras","Shego","Repion","Maria Jose Llergo","Mujeres","Facto Delafe y las Flores Azules","Estopa","Héroes del Silencio","Vetusta Morla","Love of Lesbian","Amaral","Mecano","Fito & Fitipaldis","La Oreja de Van Gogh","Extremoduro","Hombres G","El Canto del Loco","Marea","Los Planetas","Sidonie","Dorian","Izal","Lori Meyers","La Casa Azul","Sober","Mägo de Oz","Jarabe de Palo","Celtas Cortos","Los Secretos","Duncan Dhu","Radio Futura","La Polla Records","Ska-P","Rosendo","Barricada","BTS","BLACKPINK","TWICE","Stray Kids","SEVENTEEN","EXO","Red Velvet","NewJeans","ATEEZ","ENHYPEN","Girls' Generation","Big Bang","TXT","(G)I-DLE","ITZY","aespa","NCT 127","MAMAMOO"],
  },
  {
    id: 'cars', label: 'Car Models', icon: '🏎️', hint: 'car',
    items: ['Mustang','Corvette','Countach','Testarossa','Miura','Diablo','Carrera','Cayman','Defender','Wrangler','Beetle','Supra','Skyline','Impreza','Charger','Camaro','Challenger','Stratos','Integrale','Quattro','Espada','Daytona','Roadster','Veyron'],
  },
  {
    id: 'toys90', label: "'90s Toys", icon: '🧸', hint: 'toy',
    items: ['Tamagotchi','Furby','Game Boy','Beanie Baby','Pog','Polly Pocket','Super Soaker','Buzz Lightyear','Tickle Me Elmo','Yo-Yo','Slinky','Lego','Nerf','Skip-It','Pokémon','Sky Dancer','Bop It','Etch A Sketch','Stretch Armstrong','Troll Doll','Mr. Potato Head','Hot Wheels','Razor Scooter','Spirograph'],
  },
  {
    id: 'capitals', label: 'World Capitals', icon: '🌍', hint: 'capital city',
    items: ['Tokyo','Reykjavik','Nairobi','Lima','Oslo','Cairo','Hanoi','Lisbon','Vienna','Helsinki','Ottawa','Canberra','Brasília','Wellington','Athens','Dublin','Prague','Budapest','Santiago','Bangkok','Amman','Kigali','Tallinn','Quito'],
  },
  {
    id: 'movies', label: 'Movies', icon: '🎬', hint: 'film',
    items: ['Inception','Matrix','Interstellar','Gladiator','Casablanca','Goodfellas','Whiplash','Parasite','Alien','Akira','Metropolis','Amélie','Drive','Dune','Arrival','Memento','Coco','Up','Spirited Away','Blade Runner','Jaws','Fargo','Rashomon','Brazil'],
  },
  {
    id: 'books', label: 'Books', icon: '📚', hint: 'novel',
    items: ['Dune','1984','Hyperion','Foundation','Neuromancer','Fahrenheit 451','Solaris','Frankenstein','Dracula','Ulysses','Moby Dick','Catch-22','Slaughterhouse-Five','Snow Crash','Beloved','Middlemarch','Persepolis','Lolita','Dubliners','Cosmos','Sapiens','Watchmen','Kindred','Recursion'],
  },
  {
    id: 'games', label: 'Retro Games', icon: '🎮', hint: 'video game',
    items: ['Tetris','Pac-Man','Doom','Zelda','Metroid','Sonic','Mega Man','Castlevania','Pong','Galaga','Donkey Kong','Street Fighter','Mortal Kombat','Contra','Pitfall','Asteroids','Centipede','Bomberman','Frogger','Tron','Gauntlet','Defender','Q*bert','Dig Dug'],
  },
  {
    id: 'myth', label: 'Greek Myth', icon: '🏛️', hint: 'Greek mythology',
    items: ['Zeus','Athena','Apollo','Artemis','Hermes','Poseidon','Hades','Ares','Hera','Hephaestus','Dionysus','Atlas','Prometheus','Icarus','Perseus','Theseus','Achilles','Odysseus','Medusa','Hydra','Cerberus','Pegasus','Chimera','Phoenix'],
  },
  {
    id: 'stars', label: 'Constellations', icon: '✨', hint: 'constellation',
    items: ['Orion','Lyra','Cassiopeia','Andromeda','Draco','Pegasus','Phoenix','Aquila','Cygnus','Vega','Sirius','Polaris','Centaurus','Perseus','Hercules','Pavo','Corvus','Lupus','Carina','Hydra','Auriga','Cetus','Pyxis','Aries'],
  },
  {
    id: 'volcanoes', label: 'Volcanoes', icon: '🌋', hint: 'volcano',
    items: ['Vesuvius','Etna','Krakatoa','Mount Fuji','Kilimanjaro','Stromboli','Cotopaxi','Pinatubo','Hekla','Eyjafjallajökull','Mauna Loa','Erebus','Teide','Popocatépetl','Tambora','Santorini','Ruapehu','Sakurajima','Nyiragongo','Taal','Mount Pelée','Mount Rainier','Mount Shasta','Vulcano'],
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

// Imagen representativa desde Wikipedia (sin clave, con CORS).
export async function fetchImage(item, hint, signal) {
  const q = encodeURIComponent(`${item} ${hint}`)
  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${q}&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=520`
  try {
    const res = await fetch(url, { signal })
    const data = await res.json()
    const pages = data?.query?.pages
    if (!pages) return null
    const first = Object.values(pages)[0]
    return first?.thumbnail?.source || null
  } catch {
    return null
  }
}
