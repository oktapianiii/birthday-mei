function openLetter() {
  const envelope = document.getElementById("envelope");

  // kasih animasi
  envelope.classList.add("open");

  // delay sebelum pindah halaman
  setTimeout(() => {
    window.location.href = "surat.html"; // halaman isi surat kamu nanti
  }, 800);
}
function goBack() {
  window.location.href = "gallery.html";
}