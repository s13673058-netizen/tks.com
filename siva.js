
const offices = [
    { city: "Vijayawada", state: "Andhra Pradesh", country: "India", number: "99240055" },
    { city: "New Delhi", state: "", country: "India", number: "99240055" },
    { city: "Nagapattinam", state: "Tamil Nadu", country: "India", number: "99240055" },
    { city: "Tokyo", state: "", country: "Japan", number: "99240055" },
    { city: "Gnijó", state: "", country: "Spain", number: "99240055" }
];

const companyInfo = {
    name: "TKS Industrial Company Limited",
    owner: "SIVAHARISH.T",
    CEO: "SELVAM",
    about: "TKS is an industrial company specializing in manufacturing and technology."
};

function openChat() {
    document.getElementById("chatbot").classList.remove("chat-closed");
    document.getElementById("chatbot").classList.add("chat-open");
    document.getElementById("chat-button").style.display = "none";
}

function closeChat() {
    document.getElementById("chatbot").classList.remove("chat-open");
    document.getElementById("chatbot").classList.add("chat-closed");
    document.getElementById("chat-button").style.display = "block";
}

function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();
    if(message === "") return;

    let chatBody = document.getElementById("chat-body");
    chatBody.innerHTML += `<div class="user-msg"><b>You:</b> ${message}</div>`;

    let reply = "Sorry, I don't understand. Please contact support.";
    let msg = message.toLowerCase();


    if(msg.includes("hello") || msg.includes("hi")) {
        reply = "Hello! Welcome to TKS Company. How can I help you?";
    }
    else if(msg.includes("about")) {
        reply = companyInfo.about;
    }
    else if(msg.includes("owner") || msg.includes("who owns") || msg.includes("founder")) {
        reply = `The owner of ${companyInfo.name} is ${companyInfo.owner}.`;
    }
    else if(msg.includes("ceo") || msg.includes("who is the ceo")) {
        reply = `The CEO of ${companyInfo.name} is ${companyInfo.CEO}.`;
    }
    else if(msg.includes("location") || msg.includes("office")) {
        reply = "We have offices in:\n";
        offices.forEach((o, i) => {
            reply += `${i+1}. ${o.city}, ${o.state ? o.state + ", " : ""}${o.country}\n`;
        });
    }
    else {
        let found = offices.find(o => msg.includes(o.city.toLowerCase()));
        if(found) {
            reply = `Office: ${found.city}, ${found.state ? found.state + ", " : ""}${found.country}\nPhone: ${found.number}`;
        }
        else if(msg.includes("contact") || msg.includes("number") || msg.includes("phone")) {
            reply = "Office contact numbers:\n";
            offices.forEach(o => {
                reply += `${o.city}: ${o.number}\n`;
            });
        }
    }

    chatBody.innerHTML += `<div class="bot-msg"><b>TSK Assist:</b> ${reply}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
    input.value = "";
}
document.getElementById('jobForm').addEventListener('submit', function(e){
    e.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const position = document.getElementById('position').value;
    const resume = document.getElementById('resume').files[0];
    const cover = document.getElementById('cover').value;

    if(!name || !email || !phone || !position || !resume || !cover){
        alert("Please fill all fields!");
        return;
    }

    const message = document.getElementById('message');
    message.innerHTML = `Thank you, ${name}! Your application for "${position}" has been submitted successfully.`;

    document.getElementById('jobForm').reset();
});




// Footer JS for TKS Website

// 📌 Show current year automatically in footer
document.addEventListener("DOMContentLoaded", function () {
  const footerYear = document.querySelector(".footer-bottom p");
  if (footerYear) {
    let currentYear = new Date().getFullYear();
    footerYear.innerHTML = `© TKS Industrial Co. Ltd. 2005–${currentYear}. All rights reserved.`;
  }
});

// 📌 Add click alert for app icons
const appIcons = document.querySelectorAll(".app-icons img");
appIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    alert("Redirecting to download page...");
  });
});

// 📌 Optional: Smooth scroll for footer links
const footerLinks = document.querySelectorAll("footer a");
footerLinks.forEach(link => {
  link.addEventListener("click", function (e) {
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});


