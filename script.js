const modal = document.getElementById("myModal");
const img = document.getElementById("myImg");
const modalImg = document.getElementById("img01");
const closeBtn = document.querySelector(".close");

img.onclick = () => {
  modal.style.display = "block";
  modalImg.src = img.src;
};

closeBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};
