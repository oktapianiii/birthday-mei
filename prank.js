window.onload = function () {
  const popup = document.getElementById("popup");
  const sound = document.getElementById("boomSound");

  // munculin popup
  popup.classList.add("show");

  // play sound
  sound.play().catch(() => {});

  // ⏱️ tampil selama 10 detik
  setTimeout(() => {
    popup.classList.remove("show");
    popup.classList.add("hide");
  }, 3000); // 10.000 ms = 10 detik
};

function nextPage() {
  window.location.href = "gallery.html"; // lanjut ke halaman akhir
}