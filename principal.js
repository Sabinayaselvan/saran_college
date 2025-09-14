// If you want to add ticker animation for Flash News
document.addEventListener("DOMContentLoaded", () => {
  const ticker = document.getElementById("ticker");
  if (!ticker) return;

  let index = 0;
  const items = ticker.children;
  setInterval(() => {
    for (let i = 0; i < items.length; i++) {
      items[i].style.display = i === index ? "block" : "none";
    }
    index = (index + 1) % items.length;
  }, 4000);
});
