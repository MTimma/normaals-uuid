/**
 * Latvian word dictionaries with proper grammatical gender handling
 * All nouns have gender markers (m = masculine, f = feminine)
 * All adjectives and colors have both masculine and feminine forms
 */

const nouns = [
  // Masculine nouns
  { word: 'gurķis', gender: 'm' },      // cucumber
  { word: 'koks', gender: 'm' },        // tree
  { word: 'kaķis', gender: 'm' },       // cat
  { word: 'suns', gender: 'm' },        // dog
  { word: 'zirgs', gender: 'm' },       // horse
  { word: 'putns', gender: 'm' },       // bird
  { word: 'lācis', gender: 'm' },       // bear
  { word: 'vilks', gender: 'm' },       // wolf
  { word: 'zaķis', gender: 'm' },       // rabbit
  { word: 'lapsa', gender: 'f' },       // fox (feminine in Latvian)
  { word: 'ezis', gender: 'm' },        // hedgehog
  { word: 'vāveris', gender: 'm' },     // squirrel
  { word: 'āzis', gender: 'm' },        // goat
  { word: 'bullis', gender: 'm' },      // bull
  { word: 'gailis', gender: 'm' },      // rooster
  { word: 'tauriņš', gender: 'm' },     // butterfly
  { word: 'zirneklis', gender: 'm' },   // spider
  { word: 'vēzis', gender: 'm' },       // crab/cancer
  { word: 'vējš', gender: 'm' },        // wind
  { word: 'lietus', gender: 'm' },      // rain
  { word: 'sniegs', gender: 'm' },      // snow
  { word: 'ledus', gender: 'm' },       // ice
  { word: 'mēness', gender: 'm' },      // moon
  { word: 'mākoņš', gender: 'm' },      // cloud
  { word: 'kalns', gender: 'm' },       // mountain
  { word: 'ezers', gender: 'm' },       // lake
  { word: 'krusts', gender: 'm' },      // cross
  { word: 'tilts', gender: 'm' },       // bridge
  { word: 'tornis', gender: 'm' },      // tower
  { word: 'dārzs', gender: 'm' },       // garden
  { word: 'mežs', gender: 'm' },        // forest
  { word: 'ceļš', gender: 'm' },        // road
  { word: 'lauks', gender: 'm' },       // field
  { word: 'krasts', gender: 'm' },      // shore
  { word: 'klinšs', gender: 'm' },      // cliff
  { word: 'avots', gender: 'm' },       // spring/source
  { word: 'ūdens', gender: 'm' },       // water
  { word: 'uguns', gender: 'm' },       // fire
  { word: 'akmeņš', gender: 'm' },      // stone
  { word: 'smiltis', gender: 'f' },     // sand (plural feminine)
  { word: 'dimants', gender: 'm' },     // diamond
  { word: 'zelts', gender: 'm' },       // gold
  { word: 'sudrabs', gender: 'm' },     // silver
  { word: 'varš', gender: 'm' },        // copper
  { word: 'tērauds', gender: 'm' },     // steel
  { word: 'kristāls', gender: 'm' },    // crystal
  { word: 'saule', gender: 'f' },       // sun (feminine)
  { word: 'debess', gender: 'f' },      // sky
  { word: 'zeme', gender: 'f' },        // earth
  { word: 'jūra', gender: 'f' },        // sea
  { word: 'upe', gender: 'f' },         // river
  
  // Feminine nouns
  { word: 'māja', gender: 'f' },        // house
  { word: 'zvaigzne', gender: 'f' },    // star
  { word: 'zivs', gender: 'f' },        // fish
  { word: 'mašīna', gender: 'f' },      // car
  { word: 'puķe', gender: 'f' },        // flower
  { word: 'roze', gender: 'f' },        // rose
  { word: 'pļava', gender: 'f' },       // meadow
  { word: 'zāle', gender: 'f' },        // grass
  { word: 'vītne', gender: 'f' },       // vine
  { word: 'zīle', gender: 'f' },        // tit (bird)
  { word: 'bezdelīga', gender: 'f' },   // swallow
  { word: 'strazds', gender: 'm' },     // thrush
  { word: 'lakstīgala', gender: 'f' },  // nightingale
  { word: 'pīle', gender: 'f' },        // duck
  { word: 'vista', gender: 'f' },       // chicken
  { word: 'govs', gender: 'f' },        // cow
  { word: 'aita', gender: 'f' },        // sheep
  { word: 'cūka', gender: 'f' },        // pig
  { word: 'spalva', gender: 'f' },      // feather
  { word: 'spārns', gender: 'm' },      // wing
  { word: 'aste', gender: 'f' },        // tail
  { word: 'kāja', gender: 'f' },        // leg/foot
  { word: 'roka', gender: 'f' },        // hand/arm
  { word: 'galva', gender: 'f' },       // head
  { word: 'seja', gender: 'f' },        // face
  { word: 'sirds', gender: 'f' },       // heart
  { word: 'dvēsele', gender: 'f' },     // soul
  { word: 'doma', gender: 'f' },        // thought
  { word: 'sapnis', gender: 'm' },      // dream
  { word: 'dziesma', gender: 'f' },     // song
  { word: 'mūzika', gender: 'f' },      // music
  { word: 'deja', gender: 'f' },        // dance
  { word: 'māksla', gender: 'f' },      // art
  { word: 'glezna', gender: 'f' },      // painting
  { word: 'grāmata', gender: 'f' },     // book
  { word: 'lapa', gender: 'f' },        // leaf/page
  { word: 'zīme', gender: 'f' },        // sign
  { word: 'krāsa', gender: 'f' },       // color
  { word: 'gaisma', gender: 'f' },      // light
  { word: 'ēna', gender: 'f' },         // shadow
  { word: 'nakts', gender: 'f' },       // night
  { word: 'diena', gender: 'f' },       // day
  { word: 'rīts', gender: 'm' },        // morning
  { word: 'vakars', gender: 'm' },      // evening
  { word: 'ziema', gender: 'f' },       // winter
  { word: 'pavasaris', gender: 'm' },   // spring
  { word: 'vasara', gender: 'f' },      // summer
  { word: 'rudens', gender: 'm' },      // autumn
  { word: 'laiks', gender: 'm' },       // time
  { word: 'brīdis', gender: 'm' },      // moment
  { word: 'stunda', gender: 'f' },      // hour
  { word: 'minūte', gender: 'f' },      // minute
  { word: 'sekunde', gender: 'f' },     // second
  { word: 'vārds', gender: 'm' },       // word
  { word: 'teikums', gender: 'm' },     // sentence
  { word: 'valoda', gender: 'f' },      // language
  { word: 'balss', gender: 'f' },       // voice
  { word: 'skaņa', gender: 'f' },       // sound
  { word: 'klusums', gender: 'm' },     // silence
  { word: 'spēks', gender: 'm' },       // power/strength
  { word: 'drosme', gender: 'f' },      // courage
  { word: 'gudrība', gender: 'f' },     // wisdom
  { word: 'prieks', gender: 'm' },      // joy
  { word: 'skumjas', gender: 'f' },     // sadness
  { word: 'mīlestība', gender: 'f' },   // love
  { word: 'draugs', gender: 'm' },      // friend (male)
  { word: 'draudzene', gender: 'f' },   // friend (female)
  { word: 'ģimene', gender: 'f' },      // family
  { word: 'bērns', gender: 'm' },       // child
  { word: 'tēvs', gender: 'm' },        // father
  { word: 'māte', gender: 'f' },        // mother
  { word: 'brālis', gender: 'm' },      // brother
  { word: 'māsa', gender: 'f' },        // sister
  { word: 'vectēvs', gender: 'm' },     // grandfather
  { word: 'vecmāmiņa', gender: 'f' },   // grandmother
  { word: 'pasaule', gender: 'f' },     // world
  { word: 'dzīve', gender: 'f' },       // life
  { word: 'nāve', gender: 'f' },        // death
  { word: 'sākums', gender: 'm' },      // beginning
  { word: 'beigas', gender: 'f' },      // end
  { word: 'ceļojums', gender: 'm' },    // journey
  { word: 'piedzīvojums', gender: 'm' },// adventure
  { word: 'stāsts', gender: 'm' },      // story
  { word: 'leģenda', gender: 'f' },     // legend
  { word: 'mīts', gender: 'm' },        // myth
  { word: 'varonis', gender: 'm' },     // hero
  { word: 'karaļš', gender: 'm' },      // king
  { word: 'karaliene', gender: 'f' },   // queen
  { word: 'princis', gender: 'm' },     // prince
  { word: 'princese', gender: 'f' },    // princess
  { word: 'pils', gender: 'f' },        // castle
  { word: 'vārti', gender: 'm' },       // gate
  { word: 'durvis', gender: 'f' },      // door
  { word: 'logs', gender: 'm' },        // window
  { word: 'siena', gender: 'f' },       // wall
  { word: 'jumts', gender: 'm' },       // roof
  { word: 'grīda', gender: 'f' },       // floor
  { word: 'kāpnes', gender: 'f' },      // stairs
  { word: 'ceļš', gender: 'm' },        // path
  { word: 'taka', gender: 'f' }         // trail
];

const adjectives = [
  { m: 'zaļš', f: 'zaļa' },           // green
  { m: 'liels', f: 'liela' },         // big
  { m: 'mazs', f: 'maza' },           // small
  { m: 'ātrs', f: 'ātra' },           // fast
  { m: 'lēns', f: 'lēna' },           // slow
  { m: 'jauns', f: 'jauna' },         // young/new
  { m: 'vecs', f: 'veca' },           // old
  { m: 'skaists', f: 'skaista' },     // beautiful
  { m: 'neglīts', f: 'neglīta' },     // ugly
  { m: 'stiprs', f: 'stipra' },       // strong
  { m: 'vājš', f: 'vāja' },           // weak
  { m: 'gudrs', f: 'gudra' },         // wise
  { m: 'muļķīgs', f: 'muļķīga' },     // foolish
  { m: 'labs', f: 'laba' },           // good
  { m: 'slikts', f: 'slikta' },       // bad
  { m: 'karsts', f: 'karsta' },       // hot
  { m: 'auksts', f: 'auksta' },       // cold
  { m: 'silts', f: 'silta' },         // warm
  { m: 'vēss', f: 'vēsa' },           // cool
  { m: 'mitrs', f: 'mitra' },         // wet
  { m: 'sauss', f: 'sausa' },         // dry
  { m: 'mīksts', f: 'mīksta' },       // soft
  { m: 'ciets', f: 'cieta' },         // hard
  { m: 'gluds', f: 'gluda' },         // smooth
  { m: 'raupjš', f: 'raupja' },       // rough
  { m: 'ass', f: 'asa' },             // sharp
  { m: 'truls', f: 'trula' },         // dull
  { m: 'gaišs', f: 'gaiša' },         // light/bright
  { m: 'tumšs', f: 'tumša' },         // dark
  { m: 'dzidrs', f: 'dzidra' },       // clear
  { m: 'duļķains', f: 'duļķaina' },   // muddy
  { m: 'tīrs', f: 'tīra' },           // clean
  { m: 'netīrs', f: 'netīra' },       // dirty
  { m: 'grezns', f: 'grezna' },       // luxurious
  { m: 'vienkāršs', f: 'vienkārša' }, // simple
  { m: 'sarežģīts', f: 'sarežģīta' }, // complex
  { m: 'viegls', f: 'viegla' },       // light/easy
  { m: 'smags', f: 'smaga' },         // heavy
  { m: 'plats', f: 'plata' },         // wide
  { m: 'šaurs', f: 'šaura' },         // narrow
  { m: 'garš', f: 'gara' },           // long
  { m: 'īss', f: 'īsa' },             // short
  { m: 'augsts', f: 'augsta' },       // tall/high
  { m: 'zems', f: 'zema' },           // low
  { m: 'dziļš', f: 'dziļa' },         // deep
  { m: 'sekls', f: 'sekla' },         // shallow
  { m: 'biezs', f: 'bieza' },         // thick
  { m: 'plāns', f: 'plāna' },         // thin
  { m: 'resns', f: 'resna' },         // fat
  { m: 'tievs', f: 'tieva' },         // slim
  { m: 'pilns', f: 'pilna' },         // full
  { m: 'tukšs', f: 'tukša' },         // empty
  { m: 'bagāts', f: 'bagāta' },       // rich
  { m: 'nabags', f: 'nabaga' },       // poor
  { m: 'dārgs', f: 'dārga' },         // expensive
  { m: 'lēts', f: 'lēta' },           // cheap
  { m: 'drošs', f: 'droša' },         // safe/sure
  { m: 'bīstams', f: 'bīstama' },     // dangerous
  { m: 'mierīgs', f: 'mierīga' },     // peaceful
  { m: 'traks', f: 'traka' },         // crazy
  { m: 'prātīgs', f: 'prātīga' },     // reasonable
  { m: 'jautrs', f: 'jautra' },       // funny
  { m: 'skumjš', f: 'skumja' },       // sad
  { m: 'priecīgs', f: 'priecīga' },   // happy
  { m: 'dusmīgs', f: 'dusmīga' },     // angry
  { m: 'mīļš', f: 'mīļa' },           // dear/sweet
  { m: 'nikns', f: 'nikna' },         // fierce
  { m: 'laipns', f: 'laipna' },       // kind
  { m: 'rupjš', f: 'rupja' },         // rude
  { m: 'pieklājīgs', f: 'pieklājīga' }, // polite
  { m: 'klusš', f: 'klusa' },         // quiet
  { m: 'skaļš', f: 'skaļa' },         // loud
  { m: 'ātrs', f: 'ātra' },           // quick
  { m: 'lēns', f: 'lēna' },           // slow
  { m: 'dzīvs', f: 'dzīva' },         // alive
  { m: 'miris', f: 'mirusi' },        // dead
  { m: 'vesels', f: 'vesela' },       // healthy
  { m: 'slims', f: 'slima' },         // sick
  { m: 'spēcīgs', f: 'spēcīga' },     // powerful
  { m: 'vārgs', f: 'vārga' },         // feeble
  { m: 'draudzīgs', f: 'draudzīga' }, // friendly
  { m: 'naidīgs', f: 'naidīga' },     // hostile
  { m: 'drosmīgs', f: 'drosmīga' },   // brave
  { m: 'bailīgs', f: 'bailīga' },     // cowardly
  { m: 'godīgs', f: 'godīga' },       // honest
  { m: 'viltīgs', f: 'viltīga' },     // cunning
  { m: 'uzticams', f: 'uzticama' },   // trustworthy
  { m: 'krāpniecisks', f: 'krāpnieciska' }, // deceitful
  { m: 'pareizs', f: 'pareiza' },     // correct
  { m: 'nepareizs', f: 'nepareiza' }, // incorrect
  { m: 'patīkams', f: 'patīkama' },   // pleasant
  { m: 'nepatīkams', f: 'nepatīkama' }, // unpleasant
  { m: 'interesants', f: 'interesanta' }, // interesting
  { m: 'garlaicīgs', f: 'garlaicīga' }, // boring
  { m: 'svarīgs', f: 'svarīga' },     // important
  { m: 'mazsvarīgs', f: 'mazsvarīga' }, // unimportant
  { m: 'brīnišķīgs', f: 'brīnišķīga' }, // wonderful
  { m: 'briesmīgs', f: 'briesmīga' }, // terrible
  { m: 'lielisks', f: 'lieliska' },   // excellent
  { m: 'perfekts', f: 'perfekta' },   // perfect
  { m: 'nepilnīgs', f: 'nepilnīga' }, // imperfect
  { m: 'īsts', f: 'īsta' },           // real
  { m: 'viltots', f: 'viltota' },     // fake
  { m: 'dabīgs', f: 'dabīga' },       // natural
  { m: 'mākslīgs', f: 'mākslīga' },   // artificial
  { m: 'svaigs', f: 'svaiga' },       // fresh
  { m: 'vecis', f: 'veca' },          // stale
  { m: 'zaļš', f: 'zaļa' },           // green/unripe
  { m: 'gatavs', f: 'gatava' },       // ready
  { m: 'brīvs', f: 'brīva' },         // free
  { m: 'aizņemts', f: 'aizņemta' }    // busy/occupied
];

const colors = [
  { m: 'sarkans', f: 'sarkana' },     // red
  { m: 'zils', f: 'zila' },           // blue
  { m: 'zaļš', f: 'zaļa' },           // green
  { m: 'dzeltens', f: 'dzeltena' },   // yellow
  { m: 'oranžs', f: 'oranža' },       // orange
  { m: 'violets', f: 'violeta' },     // purple
  { m: 'rozā', f: 'rozā' },           // pink (invariable)
  { m: 'brūns', f: 'brūna' },         // brown
  { m: 'melns', f: 'melna' },         // black
  { m: 'balts', f: 'balta' },         // white
  { m: 'pelēks', f: 'pelēka' },       // gray
  { m: 'sudraba', f: 'sudraba' },     // silver (invariable)
  { m: 'zelta', f: 'zelta' },         // golden (invariable)
  { m: 'zils', f: 'zila' },           // blue
  { m: 'tumši zils', f: 'tumši zila' }, // dark blue
  { m: 'gaiši zils', f: 'gaiši zila' }, // light blue
  { m: 'debeszils', f: 'debeszila' }, // sky blue
  { m: 'tumši zaļš', f: 'tumši zaļa' }, // dark green
  { m: 'gaiši zaļš', f: 'gaiši zaļa' }, // light green
  { m: 'tumši sarkans', f: 'tumši sarkana' }, // dark red
  { m: 'gaiši sarkans', f: 'gaiši sarkana' }, // light red
  { m: 'purpursarkans', f: 'purpursarkana' }, // crimson
  { m: 'tumši brūns', f: 'tumši brūna' }, // dark brown
  { m: 'gaiši brūns', f: 'gaiši brūna' }, // light brown
  { m: 'bēšs', f: 'bēša' },           // beige
  { m: 'krēmkrāsas', f: 'krēmkrāsas' }, // cream (invariable)
  { m: 'tirkīza', f: 'tirkīza' },     // turquoise (invariable)
  { m: 'indigo', f: 'indigo' },       // indigo (invariable)
  { m: 'lillā', f: 'lillā' },         // lilac (invariable)
  { m: 'tumši violets', f: 'tumši violeta' }, // dark purple
  { m: 'gaiši violets', f: 'gaiši violeta' }  // light purple
];

/**
 * Get a random noun from the dictionary
 * @returns {Object} { word: string, gender: 'm'|'f' }
 */
function getRandomNoun() {
  return nouns[Math.floor(Math.random() * nouns.length)];
}

/**
 * Get a random adjective in the correct gender form
 * @param {string} gender - 'm' or 'f'
 * @returns {string} The adjective in correct form
 */
function getRandomAdjective(gender) {
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  return adj[gender];
}

/**
 * Get a random color in the correct gender form
 * @param {string} gender - 'm' or 'f'
 * @returns {string} The color in correct form
 */
function getRandomColor(gender) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  return color[gender];
}

/**
 * Convert Latvian special letters to URL-friendly alternatives
 * @param {string} str - String with Latvian special letters
 * @returns {string} String with ASCII equivalents
 */
function toUrlFriendly(str) {
  const replacements = {
    'ņ': 'n', 'Ņ': 'N',
    'ķ': 'k', 'Ķ': 'K',
    'ļ': 'l', 'Ļ': 'L',
    'ū': 'u', 'Ū': 'U',
    'ā': 'a', 'Ā': 'A',
    'ē': 'e', 'Ē': 'E',
    'č': 'c', 'Č': 'C',
    'ģ': 'g', 'Ģ': 'G',
    'ī': 'i', 'Ī': 'I',
    'š': 's', 'Š': 'S',
    'ž': 'z', 'Ž': 'Z'
  };
  
  return str.replace(/[ņķļūāēčģīšžŅĶĻŪĀĒČĢĪŠŽ]/g, (match) => replacements[match] || match);
}

/**
 * Capitalize first letter of a string and handle multi-word phrases
 * For multi-word phrases (e.g., "gaiši zaļš"), capitalize each word
 * @param {string} str
 * @param {string} separator - The separator to use between words (default: '-')
 * @param {boolean} urlFriendly - Convert special letters to ASCII (default: false)
 * @returns {string}
 */
function capitalize(str, separator = '-', urlFriendly = false) {
  // Split by spaces to handle multi-word phrases
  const words = str.split(' ');
  
  // Capitalize each word
  const capitalizedWords = words.map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  );
  
  // Join with the separator
  let result = capitalizedWords.join(separator);
  
  // Convert to URL-friendly if requested
  if (urlFriendly) {
    result = toUrlFriendly(result);
  }
  
  return result;
}

module.exports = {
  nouns,
  adjectives,
  colors,
  getRandomNoun,
  getRandomAdjective,
  getRandomColor,
  capitalize,
  toUrlFriendly
};

