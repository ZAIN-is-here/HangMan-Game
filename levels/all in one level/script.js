// Words
let words = [
    "elephant", "giraffe", "kangaroo", "dolphin", "whale", "shark", "eagle", "falcon", "snake",
    "crocodile", "penguin", "wolf", "fox", "deer", "buffalo", "camel", "donkey", "goat", "sheep",
    "lion", "bear", "duck", "crab", "horse", "cow", "ox", "lamb", "cheetah", "tiger", "hare", "bull",
    "zibra", "monkey", "hen", "rat", "ostrich", "rihno", "panda", "trex", "alligator", "turtle", "gorilla",
    "afghanistan", "albania", "algeria", "andorra", "angola", "antiguaandbarbuda", "argentina", "armenia", "australia", "austria",
    "azerbaijan", "bahamas", "bahrain", "bangladesh", "barbados", "belarus", "belgium", "belize", "benin", "bhutan",
    "bolivia", "bosniaandherzegovina", "botswana", "brazil", "brunei", "bulgaria", "burkinafaso", "burundi",
    "caboverde", "cambodia", "cameroon", "canada", "centralafricanrepublic", "chad", "chile", "china", "colombia", "comoros",
    "congobrazzaville", "costarica", "croatia", "cuba", "cyprus", "czechia",
    "democraticrepublicofcongo", "denmark", "djibouti", "dominica", "dominicanrepublic",
    "ecuador", "egypt", "elsalvador", "equatorialguinea", "eritrea", "estonia", "eswatini", "ethiopia",
    "fiji", "finland", "france",
    "gabon", "gambia", "georgia", "germany", "ghana", "greece", "grenada", "guatemala", "guinea", "guineabissau", "guyana",
    "haiti", "honduras", "hungary",
    "iceland", "india", "indonesia", "iran", "iraq", "ireland", "israel", "italy",
    "jamaica", "japan", "jordan",
    "kazakhstan", "kenya", "kiribati", "kuwait", "kyrgyzstan",
    "laos", "latvia", "lebanon", "lesotho", "liberia", "libya", "liechtenstein", "lithuania", "luxembourg",
    "madagascar", "malawi", "malaysia", "maldives", "mali", "malta", "marshallislands", "mauritania", "mauritius", "mexico",
    "micronesia", "moldova", "monaco", "mongolia", "montenegro", "morocco", "mozambique", "myanmar",
    "namibia", "nauru", "nepal", "netherlands", "newzealand", "nicaragua", "niger", "nigeria", "northkorea", "northmacedonia", "norway",
    "oman",
    "pakistan", "palau", "palestine", "panama", "papuanewguinea", "paraguay", "peru", "philippines", "poland", "portugal",
    "qatar",
    "romania", "russia", "rwanda",
    "saintkittsandnevis", "saintlucia", "saintvincentandthegrenadines", "samoa", "sanmarino", "saotomeandprincipe",
    "saudiarabia", "senegal", "serbia", "seychelles", "sierraleone", "singapore", "slovakia", "slovenia", "solomonislands",
    "somalia", "southafrica", "southkorea", "southsudan", "spain", "srilanka", "sudan", "suriname", "sweden", "switzerland", "syria",
    "tajikistan", "tanzania", "thailand", "timorleste", "togo", "tonga", "trinidadandtobago", "tunisia", "turkey", "turkmenistan", "tuvalu",
    "uganda", "ukraine", "unitedarabemirates", "unitedkingdom", "unitedstatesofamerica", "uruguay", "uzbekistan",
    "vanuatu", "vaticancity", "venezuela", "vietnam",
    "yemen",
    "zambia", "zimbabwe",
    "easy", "bird", "soft", "under", "back", "cute", "work", "apple", "fish", "word", "doll", "ball", "bat",
    "bet", "fold", "fool", "cock", "magic", "more", "boat", "yoga", "stuff", "eyes", "ears", "nose", "rain", "train", "rice", "price", "ice", "male", "make", "made", "cake", "photo", "power", "game", "games", "test",
    "best", "dice", "book", "books", "tube", "play", "music", "bank", "pick", "lock", "notes", "party", "maps",
    "file", "files", "news", "new", "story", "sorry", "today", "think", "voice", "dry",
    "apple", "banana", "orange", "grape", "mango", "peach", "melon", "cherry", "kiwi", "lemon",
    "lime", "pineapple", "watermelon", "papaya", "guava", "apricot", "plum", "pear", "fig", "date",
    "pomegranate", "blueberry", "strawberry", "raspberry", "blackberry", "coconut", "avocado", "passionfruit",
    "dragonfruit", "lychee", "jackfruit", "durian", "starfruit", "grapefruit", "tangerine", "clementine",
    "persimmon", "cranberry", "gooseberry", "mulberry", "boysenberry", "currant", "olive", "quince",
    "nectarine", "kumquat", "longan", "rambutan", "sapodilla", "soursop", "tamarind",
    "abbreviation", "accessibility", "accountability", "acknowledgement", "administration", "advantageous", "advertisement", "agricultural", "alphabetical", "ambiguous",
    "amplification", "anachronistic", "anticipation", "approximation", "authorization", "biotechnology", "capitalization", "categorization", "civilization", "classification",
    "collaboration", "communication", "comprehension", "concentration", "configuration", "congratulation", "consciousness", "constitutional", "contradiction", "coordination",
    "counterattack", "cryptography", "customization", "decentralized", "demonstration", "differentiation", "discrimination", "distribution", "effectiveness", "electromagnetic",
    "entrepreneur", "environmental", "exaggeration", "experimental", "extraordinary", "familiarization", "fundamental", "generalization", "identification", "implementation",
    "improvisation", "independence", "individuality", "industrialization", "infrastructure", "interpretation", "investigation", "irrationality", "justification", "legislation",
    "manipulation", "mathematical", "misunderstanding", "modernization", "multiplication", "navigation", "notification", "optimization", "organization", "overestimation",
    "parameterization", "personalization", "philosophical", "presentation", "prioritization", "productivity", "professional", "pronunciation", "psychological", "qualification",
    "quantification", "randomization", "realization", "reconstruction", "refrigeration", "rehabilitation", "relationship", "representation", "responsibility", "revolutionary",
    "specification", "standardization", "synchronization", "telecommunication", "transformation", "transportation", "underestimation", "unification", "visualization", "vulnerability",
    "youdontknowthisword", "oryouknowthisword", "idontthinksoyouknowthiswordevenexistsotryyourbesttobeatthiswordgoodluck",
    "adventure", "amazing", "balance", "capture", "channel", "challenge", "chapter", "connect", "control", "convert",
    "creative", "culture", "damage", "database", "decision", "decorate", "discover", "dynamic", "education", "effect",
    "element", "energy", "enjoyment", "environment", "estimate", "example", "excellent", "experience", "explore", "famous",
    "favorite", "festival", "flexible", "freedom", "function", "generation", "growth", "harmony", "history", "holiday",
    "improve", "important", "incredible", "influence", "information", "internet", "journey", "knowledge", "language", "learning",
    "library", "magnetic", "material", "measure", "memory", "message", "method", "modern", "motion", "mystery",
    "natural", "network", "opinion", "opportunity", "organization", "pattern", "perfect", "personal", "picture", "popular",
    "position", "practice", "process", "program", "progress", "purpose", "quality", "reaction", "relation", "resource",
    "respect", "science", "solution", "special", "standard", "structure", "success", "system", "technology", "theory",
    "tradition", "transport", "understand", "universe", "variable", "virtual", "vision", "website", "wonder", "writing",
    "stone", "granite", "polishedgranite", "diorite", "polisheddiorite", "andesite", "polishedandesite",
    "grassblock", "dirt", "coarsedirt", "podzol", "sand", "redsand", "gravel", "clay",
    "oaklog", "sprucelog", "birchlog", "junglelog", "acacialog", "darkoaklog", "mangrovelog",
    "oakplanks", "spruceplanks", "birchplanks", "jungleplanks", "acaciaplanks", "darkoakplanks", "mangroveplanks",
    "oakleaves", "spruceleaves", "birchleaves", "jungleleaves", "acacialeaves", "darkoakleaves", "mangroveleaves",
    "cobblestone", "bedrock", "glass", "glasspane",

    "coal", "charcoal", "ironore", "goldore", "diamondore", "emeraldore", "redstoneore", "lapisore", "netherquartzore",
    "ironingot", "goldingot", "diamond", "emerald", "netheriteingot",

    "stick", "string", "feather", "flint", "leather", "paper", "book",
    "craftingtable", "furnace", "blastfurnace", "smoker", "anvil", "grindstone", "smithingtable",

    "chest", "trappedchest", "barrel", "shulkerbox", "enderchest",
    "torch", "lantern", "campfire", "soulcampfire",

    "bucket", "waterbucket", "lavabucket", "milkbucket",
    "bow", "arrow", "crossbow", "trident", "shield",

    "woodsword", "stonesword", "ironsword", "goldsword", "diamondsword", "netheritesword",
    "woodpickaxe", "stonepickaxe", "ironpickaxe", "goldpickaxe", "diamondpickaxe", "netheritepickaxe",
    "woodaxe", "stoneaxe", "ironaxe", "goldaxe", "diamondaxe", "netheriteaxe",
    "woodshovel", "stoneshovel", "ironshovel", "goldshovel", "diamondshovel", "netheriteshovel",
    "woodhoe", "stonehoe", "ironhoe", "goldhoe", "diamondhoe", "netheritehoe",

    "helmet", "chestplate", "leggings", "boots",
    "ironhelmet", "ironchestplate", "ironleggings", "ironboots",
    "diamondhelmet", "diamondchestplate", "diamondleggings", "diamondboots",
    "netheritehelmet", "netheritechestplate", "netheriteleggings", "netheriteboots",

    "apple", "goldenapple", "enchantedgoldenapple", "bread", "carrot", "potato", "bakedpotato",
    "beetroot", "beetrootsoup", "mushroomstew", "rabbitstew", "cake", "cookie", "pumpkinpie",
    "rawbeef", "cookedbeef", "rawchicken", "cookedchicken", "rawporkchop", "cookedporkchop",
    "rawmutton", "cookedmutton", "rawrabbit", "cookedrabbit",
    "cod", "cookedcod", "salmon", "cookedsalmon", "tropicalfish", "pufferfish",
    "egg", "sugar", "honeybottle", "milk",

    "map", "compass", "clock", "spyglass", "lead", "nametag",
    "bone", "bonemeal", "gunpowder", "slimeball", "blazepowder", "magmacream",
    "enderpearl", "eyeofender", "netherstar",

    "obsidian", "cryingobsidian", "netherrack", "soulsoil", "soulsand",
    "endstone", "purpurblock", "chorusfruit", "chorusflower",
    "tnt", "fireworkrocket", "fireworkstar",
    "elytra", "totemofundying",

    "zombie", "husk", "drowned",
    "skeleton", "stray", "wither", "wither_skeleton",
    "creeper", "chargedcreeper",
    "spider", "cavespider",
    "enderman", "endermite",
    "witch",
    "slime", "magmacube",
    "blaze", "ghast",
    "piglin", "zombifiedpiglin", "hoglin", "zoglin",
    "phantom", "warden",
    "vindicator", "evoker", "pillager", "ravager",
    "silverfish", "bat", "bee",
    "villager", "wanderingtrader",
    "iron_golem", "snow_golem",
    "cat", "wolf", "fox", "panda", "rabbit",
    "horse", "donkey", "mule", "llama", "traderllama",
    "cow", "pig", "sheep", "chicken", "goat",
    "frog", "turtle", "axolotl",
    "tree", "forest", "jungle", "rainforest", "grass", "flower", "leaf", "leaves", "plant", "bush",
    "vine", "moss", "mushroom", "fungus", "root", "bark", "branch", "seed", "sapling", "wood",
    "log", "woodland", "meadow", "field", "hill", "mountain", "valley", "cliff", "canyon", "plateau",
    "river", "stream", "creek", "lake", "pond", "waterfall", "ocean", "sea", "beach", "shore",
    "wave", "rain", "rainfall", "storm", "thunder", "lightning", "wind", "breeze", "cloud", "sky",
    "sun", "sunlight", "sunrise", "sunset", "moon", "moonlight", "star", "stars", "galaxy", "space",
    "earth", "soil", "dirt", "mud", "sand", "rock", "stone", "pebble", "crystal", "ice",
    "snow", "frost", "glacier", "desert", "volcano", "lava", "ash", "smoke", "fog", "mist",
    "animal", "wildlife", "nature", "ecosystem", "habitat", "environment", "green", "fresh", "oxygen", "life",
    "school", "classroom", "teacher", "student", "principal", "library", "book", "notebook", "copybook", "textbook",
    "pencil", "pen", "eraser", "sharpener", "marker", "chalk", "blackboard", "whiteboard", "desk", "chair",
    "bag", "backpack", "uniform", "badge", "reportcard", "homework", "assignment", "exam", "test", "quiz",
    "lesson", "subject", "math", "science", "english", "history", "geography", "computer", "art", "music",
    "laboratory", "lab", "project", "presentation", "attendance", "break", "lunch", "canteen", "playground", "sports",
    "bell", "timetable", "schedule", "syllabus", "grade", "score", "result", "class", "section", "group",
    "geometrybox", "calculator", "ruler", "compass", "protractor", "glue", "scissors", "paper", "folder", "file",
    "pencilcase", "waterbottle", "notepad", "highlighter", "dictionary", "atlas", "globe", "chalkdust", "librarycard", "bus",
    "technology", "computer", "laptop", "desktop", "keyboard", "mouse", "monitor", "screen", "display", "processor",
    "cpu", "gpu", "ram", "storage", "harddrive", "ssd", "motherboard", "chip", "circuit", "battery",
    "charger", "usb", "usbcable", "wifi", "bluetooth", "internet", "network", "router", "modem", "server",
    "database", "software", "hardware", "program", "coding", "code", "javascript", "python", "html", "css",
    "website", "webpage", "browser", "google", "chrome", "firefox", "edge", "safari", "app", "application",
    "mobile", "smartphone", "android", "ios", "tablet", "laptopstand", "headphones", "speaker", "microphone", "camera",
    "drone", "robot", "artificialintelligence", "ai", "machinelearning", "cloud", "cybersecurity", "hacking", "encryption", "password",
    "login", "logout", "account", "profile", "settings", "update", "download", "upload", "file", "folder",
    "game", "engine", "unity", "unreal", "pixel", "graphics", "animation", "virtual", "reality", "vr",
    "augmented", "automation", "algorithm", "data", "analytics", "networking", "signal", "wifihotspot", "tech", "startup"
];

//audios
let success = new Audio("assets/audios/success.mp3");
success.volume = 1;

let failed = new Audio("assets/audios/failed.mp3");
success.volume = 1;

//playsounds function

function successsound() {
    success.currentTime = 0;
    success.play();
};

function failedsound() {
    failed.currentTime = 0;
    failed.play();
};

// Game state
let chosenWord = words[Math.floor(Math.random() * words.length)];
let lives = 6;
let display = Array(chosenWord.length).fill("_");

// DOM elements
let wordBox = document.getElementById("word2");
let lettersDiv = document.getElementById("letters");

wordBox.textContent = display.join(" ");

// Create A-Z buttons
for (let i = 97; i <= 122; i++) {

    let btn = document.createElement("button");
    let char = String.fromCharCode(i);

    btn.innerText = char;
    btn.classList.add("letter-btn");

    btn.onclick = function () {
        guessLetter(char);
        btn.disabled = true;
    };

    lettersDiv.appendChild(btn);
}

// Main logic
function guessLetter(letter) {

    let correct = false;

    for (let i = 0; i < chosenWord.length; i++) {
        if (chosenWord[i] === letter) {
            display[i] = letter;
            correct = true;
        }
    }

    if (!correct) {
        lives--;
        updateHangman();

        // GAME OVER CHECK
        if (lives <= 0) {
            setTimeout(() => {
                alert("💀 Game Over! Word was: " + chosenWord);
            }, 100);
            failedsound();
            setTimeout(() => {
                restartGame();
            }, 3000)
            return;
        }
    }

    wordBox.textContent = display.join(" ");

    // WIN CHECK
    if (!display.includes("_")) {
        setTimeout(() => {
            alert("🎉 You Win! The Word was: " + chosenWord);
        }, 100);
        successsound();
        setTimeout(() => {
            restartGame();
        }, 3000)
    }
}

// Hangman update
function updateHangman() {


    if (lives === 5) {
        document.getElementById("body").textContent = "/    ";
    }

    if (lives === 4) {
        document.getElementById("body").textContent = "/ 0  ";
    }

    if (lives === 3) {
        document.getElementById("body").textContent = "/ 0 /";
    }

    if (lives === 2) {
        document.getElementById("legs").textContent = " |   ";
    }

    if (lives === 1) {
        document.getElementById("legs").textContent = " | | ";
    }
}

//random words displayed
if (display.length >= 5) {

    function showdisplay1() {

        let displayrandom1 = Math.floor(Math.random() * chosenWord.length);
        let displayrandom2 = Math.floor(Math.random() * chosenWord.length);

        let lettersToReveal = [];

        lettersToReveal.push(chosenWord[displayrandom1]);

        if (!lettersToReveal.includes(chosenWord[displayrandom2])) {
            lettersToReveal.push(chosenWord[displayrandom2]);
        }

        // reveal ALL matching letters
        for (let i = 0; i < chosenWord.length; i++) {
            if (lettersToReveal.includes(chosenWord[i])) {
                display[i] = chosenWord[i];
            }
        }

        wordBox.textContent = display.join(" ");

        // disable buttons
        document.querySelectorAll(".letter-btn").forEach(btn => {
            if (lettersToReveal.includes(btn.innerText)) {
                btn.disabled = true;
            }
        });
    }
} else if (display.length <= 4) {
    function showdisplay2() {
        let displayrandom1 = Math.floor(Math.random() * chosenWord.length);

        display[displayrandom1] = chosenWord[displayrandom1];

        let lettersToReveal = [];

        lettersToReveal.push(chosenWord[displayrandom1]);

        // reveal ALL matching letters
        for (let i = 0; i < chosenWord.length; i++) {
            if (lettersToReveal.includes(chosenWord[i])) {
                display[i] = chosenWord[i];
            }
        }

        wordBox.textContent = display.join(" ");

        // disable buttons for those letters
        document.querySelectorAll(".letter-btn").forEach(btn => {
            if (
                btn.innerText === chosenWord[displayrandom1]
            ) {
                btn.disabled = true;
            }
        })
    }
}


//boss function
function boss() {
    if (display.length >= 5) { showdisplay1() };
    if (display.length <= 4) { showdisplay2() };
}

//Restart
function restartGame() {
    chosenWord = words[Math.floor(Math.random() * words.length)];
    lives = 6;
    display = Array(chosenWord.length).fill("_");

    // reset hangman
    document.getElementById("body").textContent = "";
    document.getElementById("legs").textContent = "";

    //show text
    wordBox.textContent = display.join(" ");

    // enable all buttons again
    document.querySelectorAll(".letter-btn").forEach(btn => {
        btn.disabled = false;
    });

    // show new word hints again
    boss();
    
    //show text
    wordBox.textContent = display.join(" ");
}
//start
boss();