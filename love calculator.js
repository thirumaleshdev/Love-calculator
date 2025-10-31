function loveCalculator() {
  // Get names from input boxes
  var name = document.getElementById("yourName").value;
  var loverName = document.getElementById("loverName").value;

  if (name === "" || loverName === "") {
    alert("Please enter both names 💞");
    return;
  }

  var percentage = Math.floor(Math.random() * 100) + 1;
  alert("💖 " + name + " ❤️ " + loverName + " = " + percentage + "% Love!");
}

// When button is clicked, run loveCalculator()
document.getElementById("checkBtn").addEventListener("click", loveCalculator);
