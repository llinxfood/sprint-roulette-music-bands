// Sprint Roulette — themed decks. Pick a deck, spin, get a name.
export const decks = [
  {
    id: 'bands', label: 'Music Bands', icon: '🎸',
    items: ['Nirvana','Queen','Radiohead','Metallica','The Beatles','Pink Floyd','Daft Punk','Gorillaz','Arctic Monkeys','Coldplay','Muse','Foo Fighters','The Strokes','Pearl Jam','Red Hot Chili Peppers','Oasis','Blur','The Clash','Ramones','Tame Impala','Interpol','Phoenix','Kraftwerk','Soundgarden'],
  },
  {
    id: 'cars', label: 'Car Brands', icon: '🏎️',
    items: ['Ferrari','Porsche','Lamborghini','Tesla','Bugatti','Aston Martin','Maserati','Bentley','Jaguar','Lotus','McLaren','Alfa Romeo','Koenigsegg','Pagani','Lancia','Mini','Subaru','Audi','Bavaria','Mercedes','Toyota','Volvo','Mazda','Peugeot'],
  },
  {
    id: 'toys90', label: "'90s Toys", icon: '🧸',
    items: ['Tamagotchi','Furby','Game Boy','Beanie Baby','Pog','Polly Pocket','Super Soaker','Buzz Lightyear','Tickle Me Elmo','Yo-Yo','Slinky','Lego','Nerf','Skip-It','Pokémon Card','Sky Dancer','Bop It','Etch A Sketch','Stretch Armstrong','Troll','Mr. Potato Head','Hot Wheels','Razor','Spirograph'],
  },
  {
    id: 'capitals', label: 'World Capitals', icon: '🌍',
    items: ['Tokyo','Reykjavik','Nairobi','Lima','Oslo','Cairo','Hanoi','Lisbon','Vienna','Helsinki','Ottawa','Canberra','Brasília','Wellington','Athens','Dublin','Prague','Budapest','Santiago','Bangkok','Amman','Kigali','Tallinn','Quito'],
  },
  {
    id: 'movies', label: 'Movies', icon: '🎬',
    items: ['Inception','Matrix','Interstellar','Gladiator','Casablanca','Goodfellas','Whiplash','Parasite','Alien','Akira','Metropolis','Amélie','Drive','Dune','Arrival','Memento','Coco','Up','Spirited Away','Blade Runner','Jaws','Fargo','Rashomon','Brazil'],
  },
  {
    id: 'books', label: 'Books', icon: '📚',
    items: ['Dune','1984','Hyperion','Foundation','Neuromancer','Fahrenheit 451','Solaris','Frankenstein','Dracula','Ulysses','Moby Dick','Catch-22','Slaughterhouse','Snow Crash','Beloved','Middlemarch','Persepolis','Lolita','Dubliners','Cosmos','Sapiens','Watchmen','Kindred','Recursion'],
  },
  {
    id: 'games', label: 'Retro Games', icon: '🎮',
    items: ['Tetris','Pac-Man','Doom','Zelda','Metroid','Sonic','Mega Man','Castlevania','Pong','Galaga','Donkey Kong','Street Fighter','Mortal Kombat','Contra','Pitfall','Asteroids','Centipede','Bomberman','Frogger','Tron','Gauntlet','Defender','Qbert','Dig Dug'],
  },
  {
    id: 'myth', label: 'Greek Myth', icon: '🏛️',
    items: ['Zeus','Athena','Apollo','Artemis','Hermes','Poseidon','Hades','Ares','Hera','Hephaestus','Dionysus','Atlas','Prometheus','Icarus','Perseus','Theseus','Achilles','Odysseus','Medusa','Hydra','Cerberus','Pegasus','Chimera','Phoenix'],
  },
  {
    id: 'stars', label: 'Constellations', icon: '✨',
    items: ['Orion','Lyra','Cassiopeia','Andromeda','Draco','Pegasus','Phoenix','Aquila','Cygnus','Vega','Sirius','Polaris','Centaurus','Perseus','Hercules','Pavo','Corvus','Lupus','Carina','Hydra','Auriga','Cetus','Pyxis','Aries'],
  },
  {
    id: 'volcanoes', label: 'Volcanoes', icon: '🌋',
    items: ['Vesuvius','Etna','Krakatoa','Fuji','Kilimanjaro','Stromboli','Cotopaxi','Pinatubo','Hekla','Eyjafjalla','Mauna Loa','Erebus','Teide','Popocatépetl','Tambora','Santorini','Ruapehu','Sakurajima','Nyiragongo','Taal','Pelée','Rainier','Shasta','Vulcano'],
  },
]

export const deckById = id => decks.find(d => d.id === id) || decks[0]
