// Award a stamp only after a real game action.
function earnGateStamp(game) {
  try {
    const key = "gate03-played-v2-" + game;
    if (localStorage.getItem(key) !== "yes") localStorage.setItem(key, "yes");
  } catch {
    // Use Live Server if the browser blocks local storage.
  }
}
