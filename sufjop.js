document.getElementById("jobForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("message").innerHTML = 
      "<p style='color: green; font-size:18px;'>✅ Application Submitted Successfully! Thank you.</p>";
    document.getElementById("jobForm").reset(); // clear form
});
