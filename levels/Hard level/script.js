// Words
let words = [
"abbreviation","accessibility","accountability","acknowledgement","administration","advantageous","advertisement","agricultural","alphabetical","ambiguous",
"amplification","anachronistic","anticipation","approximation","authorization","biotechnology","capitalization","categorization","civilization","classification",
"collaboration","communication","comprehension","concentration","configuration","congratulation","consciousness","constitutional","contradiction","coordination",
"counterattack","cryptography","customization","decentralized","demonstration","differentiation","discrimination","distribution","effectiveness","electromagnetic",
"entrepreneur","environmental","exaggeration","experimental","extraordinary","familiarization","fundamental","generalization","identification","implementation",
"improvisation","independence","individuality","industrialization","infrastructure","interpretation","investigation","irrationality","justification","legislation",
"manipulation","mathematical","misunderstanding","modernization","multiplication","navigation","notification","optimization","organization","overestimation",
"parameterization","personalization","philosophical","presentation","prioritization","productivity","professional","pronunciation","psychological","qualification",
"quantification","randomization","realization","reconstruction","refrigeration","rehabilitation","relationship","representation","responsibility","revolutionary",
"specification","standardization","synchronization","telecommunication","transformation","transportation","underestimation","unification","visualization","vulnerability",
"youdontknowthisword", "oryouknowthisword", "idontthinksoyouknowthiswordevenexistsotryyourbesttobeatthiswordgoodluck"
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

    // enable all buttons again
    document.querySelectorAll(".letter-btn").forEach(btn => {
        btn.disabled = false;
    });

    // show new word hints again
    boss();
    
    wordBox.textContent = display.join(" ");
}

//start
boss();