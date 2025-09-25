const hoverTarget = document.getElementById("hover-target");
const hoverBox = document.getElementById("hover-box");

hoverTarget.addEventListener("mouseenter", () => {
  hoverBox.classList.remove("opacity-0");
  hoverBox.classList.add("opacity-100");
});

hoverTarget.addEventListener("mouseleave", () => {
  hoverBox.classList.remove("opacity-100");
  hoverBox.classList.add("opacity-0");
});