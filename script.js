const compliments = [
    { text: "Your brain has too many tabs open, but they're all interesting.", category: "funny" },
    { text: "You're proof that chaos can be adorable.", category: "funny" },
    { text: "Your sense of humor deserves its own Netflix special.", category: "funny" },
    { text: "You have the energy of a Wi-Fi signal that never drops.", category: "funny" },
    { text: "You're like a software update: unexpectedly impressive.", category: "funny" },
    { text: "You make awkward situations look professionally managed.", category: "funny" },
    { text: "If overthinking were a sport, you'd have Olympic gold.", category: "funny" },
    { text: "You're the human version of finding money in an old pocket.", category: "funny" },
    { text: "Your existence is a plot twist nobody saw coming.", category: "funny" },
    { text: "You deserve a trophy for being this effortlessly weird.", category: "funny" },
    { text: "You're cooler than the other side of the pillow.", category: "funny" },
    { text: "Your personality has better features than most apps.", category: "funny" },
    { text: "You could make a loading screen entertaining.", category: "funny" },
    { text: "You're a walking reminder that weird is wonderful.", category: "funny" },
    { text: "Your jokes have better timing than my alarm clock.", category: "funny" },
    { text: "You're the plot armor in your own story.", category: "funny" },
    { text: "Even your mistakes have main-character energy.", category: "funny" },
    { text: "You're more refreshing than a cold drink on a hot day.", category: "funny" },
    { text: "You have the ability to make difficult things look easy.", category: "motivational" },
    { text: "You are capable of more than you imagine.", category: "motivational" },
    { text: "Every small step you take is progress.", category: "motivational" },
    { text: "Your dedication will take you places.", category: "motivational" },
    { text: "You have everything it takes to keep growing.", category: "motivational" },
    { text: "Your potential is bigger than your doubts.", category: "motivational" },
    { text: "You make persistence look powerful.", category: "motivational" },
    { text: "Your hard work is building something meaningful.", category: "motivational" },
    { text: "You are stronger than your toughest days.", category: "motivational" },
    { text: "Your ideas deserve to be brought to life.", category: "motivational" },
    { text: "You have the courage to start again.", category: "motivational" },
    { text: "Your progress matters, even when nobody notices.", category: "motivational" },
    { text: "You are becoming someone your future self will thank.", category: "motivational" },
    { text: "Your determination is one of your greatest strengths.", category: "motivational" },
    { text: "You can turn challenges into opportunities.", category: "motivational" },
    { text: "You bring value wherever you go.", category: "motivational" },
    { text: "Your journey is worth believing in.", category: "motivational" },
    { text: "You have the power to create your own opportunities.", category: "motivational" },
    { text: "You're a limited edition, and probably a little weird.", category: "silly" },
    { text: "You shine brighter than a disco ball in a library.", category: "silly" },
    { text: "You're basically sunshine wearing shoes.", category: "silly" },
    { text: "Your vibe is 90% magic and 10% snacks.", category: "silly" },
    { text: "You're the reason rubber ducks believe in themselves.", category: "silly" },
    { text: "You have the elegance of a dancing penguin.", category: "silly" },
    { text: "You're sweeter than a cupcake with extra frosting.", category: "silly" },
    { text: "Your smile could make a potato feel fancy.", category: "silly" },
    { text: "You're a walking glitter explosion.", category: "silly" },
    { text: "You have the charm of a sleepy kitten.", category: "silly" },
    { text: "You're more magical than a flying spaghetti monster.", category: "silly" },
    { text: "You deserve a crown made of pizza slices.", category: "silly" },
    { text: "You're the human equivalent of a happy dance.", category: "silly" },
    { text: "Your sparkle needs its own warning label.", category: "silly" },
    { text: "You're a tiny tornado of awesome.", category: "silly" },
    { text: "You could make a cactus feel cuddly.", category: "silly" },
    { text: "You're the marshmallow in a world full of toast.", category: "silly" },
    { text: "You are ridiculously, unnecessarily wonderful.", category: "silly" }
];

const generateButton = document.getElementById("generate-btn");
const complimentDisplay = document.getElementById("compliment");
generateButton.addEventListener("click", function() {
    const selectedCategory = document.getElementById("category").value;

    const filteredCompliments = selectedCategory === "all"
        ? compliments
        : compliments.filter(function(compliment) {
            return compliment.category === selectedCategory;
        });
    const randomIndex = Math.floor(Math.random() * filteredCompliments.length);

    const randomCompliment = filteredCompliments[randomIndex];

    complimentDisplay.style.animation = "none";

    void complimentDisplay.offsetWidth;

    complimentDisplay.textContent = randomCompliment.text;

    complimentDisplay.style.animation = "fadeIn 0.5s ease-in forwards";
});
const shareButton = document.getElementById("share-btn");

shareButton.addEventListener("click", async function() {
    const compliment = complimentDisplay.textContent;

    if (compliment === "quote") {
        alert("Generate a compliment first!");
        return;
    }

    if (navigator.share) {
        await navigator.share({
            title: "A Compliment For You",
            text: compliment
        });
    } else {
        await navigator.clipboard.writeText(compliment);
        alert("Compliment copied to clipboard!");
    }
});
const dailyComplimentDisplay = document.getElementById("daily-compliment");

const today = new Date().toDateString();

let savedDate = localStorage.getItem("complimentDate");
let savedCompliment = localStorage.getItem("dailyCompliment");

if (savedDate !== today || !savedCompliment) {
    const randomIndex = Math.floor(Math.random() * compliments.length);
    savedCompliment = compliments[randomIndex].text;

    localStorage.setItem("complimentDate", today);
    localStorage.setItem("dailyCompliment", savedCompliment);
}

dailyComplimentDisplay.textContent = savedCompliment;

const submitButton = document.getElementById("submit-compliment");

submitButton.addEventListener("click", function() {
    const userCompliment = document.getElementById("user-compliment").value.trim();
    const userCategory = document.getElementById("user-category").value;

    if (userCompliment === "") {
        alert("Please enter a compliment!");
        return;
    }

    const newCompliment = {
        text: userCompliment,
        category: userCategory
    };

    compliments.push(newCompliment);

    let userCompliments = JSON.parse(localStorage.getItem("userCompliments")) || [];

    userCompliments.push(newCompliment);

    localStorage.setItem("userCompliments", JSON.stringify(userCompliments));

    document.getElementById("user-compliment").value = "";

    alert("Your compliment has been added!");
});

const savedUserCompliments = JSON.parse(localStorage.getItem("userCompliments")) || [];

compliments.push(...savedUserCompliments);
