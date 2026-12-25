(() => {
  const dialog = document.querySelector(".viewer");
  const picture = dialog.querySelector("img");
  const shots = [...document.querySelectorAll(".shot-trigger")];
  let current = 0;

  function show(index) {
    current = (index + shots.length) % shots.length;
    const source = shots[current].querySelector("img");
    picture.alt = source.alt;
    picture.src = source.src;
    dialog.querySelector("output").textContent = `${current + 1} / ${shots.length} · ${source.dataset.title}`;
    if (!dialog.open) dialog.showModal();
  }

  shots.forEach((shot, index) => shot.addEventListener("click", event => {
    event.preventDefault();
    show(index);
  }));
  dialog.querySelector(".prev").onclick = () => show(current - 1);
  dialog.querySelector(".next").onclick = () => show(current + 1);
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onkeydown = event => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  };
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
})();
