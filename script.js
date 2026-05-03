function filterKategori(kategori) {
  const items = document.querySelectorAll(".item");

  items.forEach(item => {
    if (kategori === "all") {
      item.style.display = "block";
    } else {
      if (item.classList.contains(kategori)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    }
  });
}