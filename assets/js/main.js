
const items = [
    {
        name: "Sea Turtle",
        image: "assets/img/turtle.png",
        type: "creature",
        fact: "Sea turtles often mistake plastic bags for jellyfish, which can be harmful when eaten."
    },
    {
        name: "Oyster",
        image: "assets/img/oyster.png",
        type: "creature",
        fact: "Oysters help improve water quality by filtering up to 50 gallons of water per day. Overharvesting and pollution can threaten their populations."
    },
    {
        name: "Coral",
        image: "assets/img/coral.png",
        type: "creature",
        fact: "Rising ocean temperatures can cause coral bleaching, making it difficult for coral to survive. "
    },
    {
        name: "Shark",
        image: "assets/img/shark.png",
        type: "creature",
        fact: "Sharks are being overfished, which threatens their populations and the health of marine ecosystems. They are also being regularly hunted for their fins."
    },
    {
        name: "Starfish",
        image: "assets/img/starfish.png",
        type: "creature",
        fact: "Sea stars are sensitive to changes in their environment, including pollution."
    },
    {
        name: "Oil-Covered Bird",
        image: "assets/img/oilbird.png",
        type: "creature",
        fact: "Oil spills happen when oil is released into the environment, damaging birds' feathers, making it difficult for them to stay warm and afloat."
    },
    {
        name: "Toxic Barrel",
        image: "assets/img/toxic.png",
        type: "creature",
        fact: "Industrial pollutants and chemicals are being released into the environment and can accumulate in fish and travel through the food chain."
    },
    {
        name: "Plastic Straw",
        image: "assets/img/straw.png",
        type: "trash",
        fact: "More than 33 million plastic straws enter our oceans annually. Plastic straws can injure marine animals and break down into microplastics."
    },
    {
        name: "Plastic Bag",
        image: "assets/img/plasticbag.png",
        type: "trash",
        fact: "Plastic bags break down into smaller plastic particles that can pollute aquatic ecosystems, our soil, and our food chain."
    },
    {
        name: "Cigarette",
        image: "assets/img/cigarette.png",
        type: "trash",
        fact: "Cigarette butts can release toxic chemicals into the water."
    },
    {
        name: "Toilet Paper",
        image: "assets/img/toiletpaper.png",
        type: "trash",
        fact: "Untreated sewage can introduce harmful bacteria and excess nutrients into waterways."
    },
    {
        name: "Dead Fish",
        image: "assets/img/deadfish.png",
        type: "trash",
        fact: "Water pollution can reduce oxygen levels, causing fish and other aquatic animals to die."
    }
];


let creatures = items.filter(item => item.type === "creature");
let trash = items.filter(item => item.type === "trash");
let nextCatch = "creature";
let trashCollected = 0;
let totalCaught = 0;

const castButton = document.getElementById("cast");
const popup = document.getElementById("popup");
const catchImage = document.getElementById("catchImage");
const catchName = document.getElementById("catchName");
const catchFact = document.getElementById("catchFact");
const closePopup = document.getElementById("closePopup");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const water = document.getElementById("water");
const sparkleSound = new Audio("assets/audio/sparkle.mp3");
sparkleSound.volume = 1;


const fishingSounds = new Audio("assets/audio/splash.mp3");

fishingSounds.volume = 1;
castButton.addEventListener("click", function () {

    if (totalCaught >= 10) {
        sparkleSound.currentTime = 0;
        sparkleSound.play().catch(console.error);
        setTimeout(function () {
        resetGame();
    }, 1000);
        return;
    }

    fishingSounds.currentTime = 0;
    fishingSounds.play().catch(console.error);

    let pool;

    if (nextCatch === "creature") {
        pool = creatures;
    } else {
        pool = trash;
    }

    if (pool.length === 0) return;
    let randomIndex = Math.floor(Math.random() * pool.length);
    let caught = pool.splice(randomIndex, 1)[0];
    catchImage.src = caught.image;
    catchName.textContent = caught.name;
    popup.classList.remove("hidden");
    castButton.disabled = true;
    catchFact.textContent = caught.fact;
    totalCaught++;
    if (caught.type === "trash") {

        trashCollected++;
        nextCatch = "creature";

    } else {

        nextCatch = "trash";

    }

});


closePopup.addEventListener("click", function () {

    popup.classList.add("hidden");

    updateProgress();

    castButton.disabled = false;

    if (totalCaught >= 10) {

        castButton.textContent = "Water Cleaned! Play Again?";
        castButton.disabled = false;

    }

});

function updateProgress() {

    let progress = totalCaught * 10;

    let cleanliness = trashCollected * 20;

    progressFill.style.width = progress + "%";

    progressText.textContent =
        "Clean Water Progress: " + progress + "%";

    water.style.backgroundImage =
        `url('assets/img/water${cleanliness}.png')`;

}
function resetGame() {

    creatures = items.filter(item => item.type === "creature");
    trash = items.filter(item => item.type === "trash");
    nextCatch = "creature";
    trashCollected = 0;
    totalCaught = 0;
    castButton.textContent = "Go Fishing";
    castButton.disabled = false;
    popup.classList.add("hidden");
    updateProgress();
    water.style.backgroundImage = `url('assets/img/water0.png')`;
}