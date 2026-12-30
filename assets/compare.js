// Drag, tap or use the arrow keys to compare the wall with the design in its scan.
for (const stage of document.querySelectorAll("[data-compare]")) {
  const range = stage.querySelector("input");
  const show = (value) => {
    stage.style.animation = "none";
    stage.style.setProperty("--split", value);
  };
  const follow = (event) => {
    const box = stage.getBoundingClientRect();
    range.value = Math.round(((event.clientX - box.left) / box.width) * 100);
    show(range.value);
  };

  range.value = getComputedStyle(stage).getPropertyValue("--start");
  range.hidden = false;
  range.addEventListener("input", () => show(range.value));
  stage.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    stage.setPointerCapture(event.pointerId);
    follow(event);
  });
  stage.addEventListener("pointermove", (event) => {
    if (stage.hasPointerCapture(event.pointerId)) follow(event);
  });
}
