const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {

    let question = userInput.value.trim();

    if (question === "") {
        return;
    }

    addUserMessage(question);

    let answer = getAnswer(question.toLowerCase());

    setTimeout(() => {
        addBotMessage(answer);
    }, 500);

    userInput.value = "";
}

function addUserMessage(text) {

    let div = document.createElement("div");

    div.className = "user";

    div.innerText = "👤 " + text;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function addBotMessage(text) {

    let div = document.createElement("div");

    div.className = "bot";

    div.innerText = "🤖 " + text;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getAnswer(question) {

    if(question.includes("name")){
        return "I am College FAQ Chatbot.";
    }

    else if(question.includes("course")){
        return "We offer B.Tech, BCA, BBA, MBA and Diploma courses.";
    }

    else if(question.includes("timing")){
        return "College timings are 9:00 AM to 4:00 PM.";
    }

    else if(question.includes("location") || question.includes("address")){
        return "Our college is located in Vadodara, Gujarat.";
    }

    else if(question.includes("contact")){
        return "You can contact us at +91 9876543210.";
    }

    else if(question.includes("admission")){
        return "Admissions are open. Visit the admission office or website.";
    }

    else if(question.includes("fee")){
        return "Please contact the admission office for fee details.";
    }

    else if(question.includes("hostel")){
        return "Yes, hostel facilities are available for boys and girls.";
    }

    else if(question.includes("library")){
        return "Our college has a fully equipped library with thousands of books.";
    }

    else if(question.includes("thank")){
        return "You're welcome! 😊";
    }

    else if(question.includes("bye")){
        return "Goodbye! Have a great day. 👋";
    }

    else{
        return "Sorry, I don't understand your question.";
    }

}