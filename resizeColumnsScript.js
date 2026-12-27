const thWidthDict = {};

function createResizers() {
  //
  const minWidth = 60;
  const difference = 30; // настраиваемое значение (в зависимости от содержимого th)

  document.querySelectorAll("#listTable th").forEach(th => {
    const handle = th.querySelector(".resizer");
    let startX, startWidth;

    handle.addEventListener("pointerdown", event => {
      startX = event.clientX;
      startWidth = th.getBoundingClientRect().width;
      handle.setPointerCapture(event.pointerId);

      const move = e => {
        const width = Math.max(minWidth, startWidth + e.clientX - startX) - difference;
        th.style.width = `${width}px`;
        thWidthDict[th.id] = `${width}px`;
      };

      const stop = () => {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", stop);
        handle.removeEventListener("pointercancel", stop);
      };

      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", stop);
      handle.addEventListener("pointercancel", stop);
    });
  });

};
