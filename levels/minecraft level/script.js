// Words
let words = [
"stone","granite","polishedgranite","diorite","polisheddiorite","andesite","polishedandesite",
"grassblock","dirt","coarsedirt","podzol","sand","redsand","gravel","clay",
"oaklog","sprucelog","birchlog","junglelog","acacialog","darkoaklog","mangrovelog",
"oakplanks","spruceplanks","birchplanks","jungleplanks","acaciaplanks","darkoakplanks","mangroveplanks",
"oakleaves","spruceleaves","birchleaves","jungleleaves","acacialeaves","darkoakleaves","mangroveleaves",
"cobblestone","bedrock","glass","glasspane",

"coal","charcoal","ironore","goldore","diamondore","emeraldore","redstoneore","lapisore","netherquartzore",
"ironingot","goldingot","diamond","emerald","netheriteingot",

"stick","string","feather","flint","leather","paper","book",
"craftingtable","furnace","blastfurnace","smoker","anvil","grindstone","smithingtable",

"chest","trappedchest","barrel","shulkerbox","enderchest",
"torch","lantern","campfire","soulcampfire",

"bucket","waterbucket","lavabucket","milkbucket",
"bow","arrow","crossbow","trident","shield",

"woodsword","stonesword","ironsword","goldsword","diamondsword","netheritesword",
"woodpickaxe","stonepickaxe","ironpickaxe","goldpickaxe","diamondpickaxe","netheritepickaxe",
"woodaxe","stoneaxe","ironaxe","goldaxe","diamondaxe","netheriteaxe",
"woodshovel","stoneshovel","ironshovel","goldshovel","diamondshovel","netheriteshovel",
"woodhoe","stonehoe","ironhoe","goldhoe","diamondhoe","netheritehoe",

"helmet","chestplate","leggings","boots",
"ironhelmet","ironchestplate","ironleggings","ironboots",
"diamondhelmet","diamondchestplate","diamondleggings","diamondboots",
"netheritehelmet","netheritechestplate","netheriteleggings","netheriteboots",

"apple","goldenapple","enchantedgoldenapple","bread","carrot","potato","bakedpotato",
"beetroot","beetrootsoup","mushroomstew","rabbitstew","cake","cookie","pumpkinpie",
"rawbeef","cookedbeef","rawchicken","cookedchicken","rawporkchop","cookedporkchop",
"rawmutton","cookedmutton","rawrabbit","cookedrabbit",
"cod","cookedcod","salmon","cookedsalmon","tropicalfish","pufferfish",
"egg","sugar","honeybottle","milk",

"map","compass","clock","spyglass","lead","nametag",
"bone","bonemeal","gunpowder","slimeball","blazepowder","magmacream",
"enderpearl","eyeofender","netherstar",

"obsidian","cryingobsidian","netherrack","soulsoil","soulsand",
"endstone","purpurblock","chorusfruit","chorusflower",
"tnt","fireworkrocket","fireworkstar",
"elytra","totemofundying",

"zombie","husk","drowned",
"skeleton","stray","wither","wither_skeleton",
"creeper","chargedcreeper",
"spider","cavespider",
"enderman","endermite",
"witch",
"slime","magmacube",
"blaze","ghast",
"piglin","zombifiedpiglin","hoglin","zoglin",
"phantom","warden",
"vindicator","evoker","pillager","ravager",
"silverfish","bat","bee",
"villager","wanderingtrader",
"iron_golem","snow_golem",
"cat","wolf","fox","panda","rabbit",
"horse","donkey","mule","llama","traderllama",
"cow","pig","sheep","chicken","goat",
"frog","turtle","axolotl"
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
            setTimeout(() => {restartGame();},3000);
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
        setTimeout(() => {restartGame();},3000);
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
        let displayrandom3 = Math.floor(Math.random() * chosenWord.length);

        let lettersToReveal = [];

        lettersToReveal.push(chosenWord[displayrandom1]);

        if (!lettersToReveal.includes(chosenWord[displayrandom2])) {
            lettersToReveal.push(chosenWord[displayrandom2]);
        }

        if (!lettersToReveal.includes(chosenWord[displayrandom3])) {
            lettersToReveal.push(chosenWord[displayrandom3]);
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

        // reveal ALL matching letters (FIX)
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

// Disable all buttons
function disableAll() {
    document.querySelectorAll(".letter-btn").forEach(btn => {
        btn.disabled = true;
    });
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