let input = "";
const correctPin = "2705"; // GANTI sesuai keinginanmu

function press(num) {
  if (input.length < 4) {
    input += num;
    updateDisplay();
  }
}

function updateDisplay() {
  const spans = document.querySelectorAll("#pinDisplay span");

  spans.forEach((span, index) => {
    if (index < input.length) {
      span.style.background = "black";
    } else {
      span.style.background = "#999";
    }
  });
}

function checkPin() {
  if (input === correctPin) {
    alert("ASIKKK BENERR 💖");
    
    // setelah klik OK → pindah halaman
    window.location.href = "game.html";

  } else {
    alert("Salah 😢");
    input = "";
    updateDisplay();
  }
}