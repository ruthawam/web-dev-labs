"use strict";
// Ruth Awam - Lab 12
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
}
const name = "Ada";
let labsCompleted = 6;
let isEnrolled = true;
labsCompleted = labsCompleted + 1;
console.log(`${name} has completed ${labsCompleted} labs.`);
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const themeBtn = document.querySelector("#theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
const goals = [
    "This term, I want to learn how to build beautiful user interfaces.",
    "This term, I want to learn how to build a landing page.",
    "This term, I want to gain proficient HTML & CSS skills."
];
const goalsList = document.querySelector("#goals-list");
goals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList.appendChild(item);
});
const likeMessage = document.querySelector("#like-message");
function updateLikeDisplay(count) {
    likeCount.textContent = `${count} likes`;
    if (count >= 10) {
        likeMessage.textContent = "Wow, thanks for all the likes!";
    }
    else if (count >= 5) {
        likeMessage.textContent = "Glad you like it!";
    }
    else {
        likeMessage.textContent = "";
    }
}
const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        likeCount.textContent = `${this.likes} likes`;
    }
};
LikeCounter.render(); // show the saved count immediately on load
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", function () {
        LikeCounter.increment();
    });
}
else {
    console.warn("Like button or count element missing from the page");
}
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
getGreetingAfterDelay().then(function (message) {
    console.log(message);
});
async function showGreeting() {
    const message = await getGreetingAfterDelay();
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
async function loadFact() {
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = await response.json();
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
factBtn.addEventListener("click", loadFact);
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
locationBtn.addEventListener("click", function () {
    if (!("geolocation" in navigator)) {
        locationDisplay.textContent =
            "Geolocation isn't supported.";
        return;
    }
    navigator.geolocation.getCurrentPosition(function (position) {
        const here = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy
        };
        locationDisplay.textContent =
            `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
    }, function (error) {
        locationDisplay.textContent =
            "Location access was denied.";
        console.warn(error);
    });
});
function saveToStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
const someCatFact = { fact: "Some cats are friendly.", length: 23 };
saveToStorage("likes1", 5);
saveToStorage("lastFact", someCatFact);
const savedNumber = loadFromStorage("likes1");
const savedFact = loadFromStorage("lastFact");
console.log(savedNumber, savedFact);
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
console.log(formatLikes(7)); // "7 likes"
console.log(formatLikes("7")); // "7 likes"
function getStoredTheme() {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}
applyStoredTheme();
function demoPartialLocation() {
    const empty = {};
    console.log("PartialLocation with no properties at all is valid:", empty);
}
function demoFixedLocation() {
    const fixed = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    console.log("FixedLocation value (readonly):", fixed.latitude, fixed.longitude, fixed.accuracy);
    // uncomment the line below, then run npx tsc, to produce your
    // required screenshot:
    // fixed.latitude = 50;
}
demoPartialLocation();
demoFixedLocation();
