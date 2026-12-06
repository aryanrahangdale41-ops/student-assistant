

const input = document.querySelector(".chat-box input");
const sendBtn = document.querySelector(".chat-box button");
const messages = document.querySelector("#messages");

function addMessage(text, className) {
    const message = document.createElement("div");

    message.className = "message " + className;
    message.textContent = text;

    messages.appendChild(message);
  message.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
});
}

function getReply(text) {
    const question = text.toLowerCase();

    if (question.includes("hello") || question.includes("hi")) {
        return "Hello! Welcome to Student Assistant. How can I help you?";
    }

    if (question.includes("what is ai")) {
        return "AI stands for Artificial Intelligence. It helps machines perform tasks that normally require human intelligence.";
    }

    if (question.includes("what is python")) {
        return "Python is a popular programming language used in AI, web development and data science.";
    }

    if (question.includes("thank")) {
        return "You're welcome! Happy learning!";
    }

    return "Interesting question! I'm Student Assistant. Real AI capabilities will be added soon.";
}

function sendMessage() {
    const message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user-message");

    input.value = "";

    setTimeout(function() {
        const reply = getReply(message);
        addMessage(reply, "bot-message");
    }, 500);
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./service-worker.js")
            .then(function() {
                console.log("Service Worker Registered!");
            })
            .catch(function(error) {
                console.log("Service Worker Error:", error);
            });
    });
}