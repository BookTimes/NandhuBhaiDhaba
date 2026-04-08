const cursor = document.getElementById("custom-cursor");

window.addEventListener("mousemove", (e) => {
  // Use clientX/Y to get position relative to the viewport
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
