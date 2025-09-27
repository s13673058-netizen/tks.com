// Chatbot functionality
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender === "user" ? "user-msg" : "bot-msg");
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll
}

function botReply(question) {
  let answer = "🤔 I don’t understand. Try asking about a location.";

  const rows = document.querySelectorAll("#automation-table tbody tr");
  rows.forEach(row => {
    const location = row.dataset.location.toLowerCase();
    const projects = row.dataset.projects;
    if (question.includes(location)) {
      answer = `📊 ${row.dataset.location} has ${projects} automation projects.`;
    }
  });

  if (question.includes("highest") || question.includes("most")) {
    let highest = { location: "", projects: 0 };
    rows.forEach(row => {
      const location = row.dataset.location;
      const projects = parseInt(row.dataset.projects);
      if (projects > highest.projects) highest = { location, projects };
    });
    answer = `🚀 The most active hub is ${highest.location} with ${highest.projects} projects.`;
  }

  addMessage(answer, "bot");
}

sendBtn.addEventListener("click", () => {
  const question = userInput.value.trim().toLowerCase();
  if (question) {
    addMessage(question, "user");
    botReply(question);
    userInput.value = "";
  }
});

userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});


