
// ======================================
// J.A.R.V.I.S AI ASSISTANT
// VERSION 2.0
// ======================================

const statusText = document.getElementById("assistantStatus");
const chatBox = document.getElementById("chatBox");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const language = document.getElementById("language");

let isListening = false;

// VOICE RECOGNITION SETUP

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        isListening = true;
        statusText.innerText = "LISTENING, SIR...";
    };

    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;
        addMessage("YOU: " + command, "user");
        processCommand(command);
    };

    recognition.onerror = (event) => {
        statusText.innerText = "VOICE ERROR: " + event.error;
        isListening = false;
    };

    recognition.onend = () => {
        isListening = false;
    };
} else {
    statusText.innerText =
        "VOICE RECOGNITION NOT SUPPORTED IN THIS BROWSER";
}

// ACTIVATE JARVIS

function activateJarvis() {
    if (!recognition) {
        speak("Please use Google Chrome for voice recognition.");
        return;
    }

    recognition.lang = language.value;

    try {
        recognition.start();
    } catch (error) {
        console.log(error);
    }
}

// STOP JARVIS

function stopJarvis() {
    if (recognition && isListening) {
        recognition.stop();
    }

    speechSynthesis.cancel();
    isListening = false;
    statusText.innerText = "SYSTEM STANDBY";
}

// SPEAKING FUNCTION

function speak(text) {
    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = language.value;
    speech.rate = 0.95;
    speech.pitch = 0.9;

    speechSynthesis.speak(speech);
}

// CHAT DISPLAY

function addMessage(message, type) {
    const div = document.createElement("div");

    div.className =
        type === "user" ? "user-message" : "jarvis-message";

    div.textContent = message;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// RESPONSE FUNCTION

function reply(message) {
    addMessage("JARVIS: " + message, "jarvis");
    speak(message);
}

// PROCESS COMMANDS

function processCommand(command) {
    const text = command.toLowerCase().trim();
    const hindi = language.value === "hi-IN";

    statusText.innerText = "PROCESSING COMMAND...";

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("नमस्ते") ||
        text.includes("हेलो")
    ) {
        reply(hindi
            ? "नमस्ते सर! मैं आपकी कैसे सहायता कर सकता हूँ?"
            : "Hello Sir! How may I assist you?");
    }

    else if (
        text.includes("time") ||
        text.includes("समय")
    ) {
        const time = new Date().toLocaleTimeString(
            hindi ? "hi-IN" : "en-IN"
        );

        reply(hindi
            ? "सर, अभी समय है " + time
            : "Sir, the current time is " + time);
    }

    else if (
        text.includes("date") ||
        text.includes("तारीख")
    ) {
        const date = new Date().toLocaleDateString(
            hindi ? "hi-IN" : "en-IN"
        );

        reply(hindi
            ? "आज की तारीख है " + date
            : "Today's date is " + date);
    }

    else if (
        text.includes("your name") ||
        text.includes("who are you") ||
        text.includes("तुम कौन")
    ) {
        reply(hindi
            ? "सर, मेरा नाम जार्विस है।"
            : "Sir, my name is JARVIS, your personal assistant.");
    }

    else if (
        text.includes("open google") ||
        text.includes("गूगल खोलो")
    ) {
        reply(hindi
            ? "गूगल खोल रहा हूँ सर।"
            : "Opening Google, Sir.");

        window.open("https://www.google.com", "_blank");
    }

    else if (
        text.includes("open youtube") ||
        text.includes("यूट्यूब खोलो")
    ) {
        reply(hindi
            ? "यूट्यूब खोल रहा हूँ सर।"
            : "Opening YouTube, Sir.");

        window.open("https://www.youtube.com", "_blank");
    }

    else if (
        text.includes("thank you") ||
        text.includes("धन्यवाद")
    ) {
        reply(hindi
            ? "आपका स्वागत है सर।"
            : "You're welcome, Sir.");
    }

    else if (
        text.includes("stop") ||
        text.includes("बंद करो")
    ) {
        reply(hindi
            ? "ठीक है सर।"
            : "Understood, Sir.");

        stopJarvis();
        return;
    }

    else {
        reply(hindi
            ? "माफ कीजिए सर, मैं इस कमांड को अभी समझ नहीं पाया।"
            : "Sorry Sir, I don't understand that command yet.");
    }

    statusText.innerText = "SYSTEM ONLINE";
}

// TEXT COMMAND

function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") return;

    addMessage("YOU: " + message, "user");

    userInput.value = "";

    processCommand(message);
}

// BUTTON EVENTS

startBtn.addEventListener("click", activateJarvis);
stopBtn.addEventListener("click", stopJarvis);
sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

language.addEventListener("change", () => {
    if (recognition) {
        recognition.lang = language.value;
    }
});

// INITIAL GREETING

console.log("JARVIS AI SYSTEM INITIALIZED");
