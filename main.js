const btn = document.querySelector(".btn");
const rect = btn.getBoundingClientRect();

btn.addEventListener("click", function (e) {
  const hinhTron = document.createElement("span");
  hinhTron.classList.add("circle");
  hinhTron.style.left = e.clientX - rect.left + "px";
  hinhTron.style.top = e.clientY - rect.top + "px";
  this.appendChild(hinhTron);
  console.log(this);
});
