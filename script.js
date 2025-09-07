const container = document. querySelector(".carrossel-container");
const items = document.querySelectorAll(".carrossel-item");
const prevBtn = document.querySelector(".prev");
const nextBtn =document.querySelector(".next");

let index = 0;

function mostrarSlide(n){
      if (n < 0) index = items.length - 1;
  else if (n >= items.length) index = 0;
  else index = n;

  container.style.transform = `translateX(${-index * 100}%)`;
}

prevBtn.addEventListener("click", () => {
  mostrarSlide(index - 1);
});

nextBtn.addEventListener("click", () => {
  mostrarSlide(index + 1);
});

// Troca automática a cada 5s
setInterval(() => {
  mostrarSlide(index + 1);
}, 5000);