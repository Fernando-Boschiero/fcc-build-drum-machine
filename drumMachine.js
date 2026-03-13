const drumPads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

const keyMessages = {
  Q: "Guitar 1",
  W: "Guitar 2",
  E: "Guitar 3",
  A: "Guitar 4",
  S: "Clap",
  D: "Hi-hat",
  Z: "Low Tom",
  X: "Bass",
  C: "pst",
};

const playAndDisplay = (audio, key) => {
  audio.currentTime = 0;
  audio.play();
  display.innerText = keyMessages[key];
};

drumPads.forEach((drumPad) => {
  drumPad.addEventListener("click", (event) => {
    const audio = event.currentTarget.querySelector("audio");
    const key = audio.id;
    playAndDisplay(audio, key);
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  drumPads.forEach((drumPad) => {
    if (drumPad.innerText.trim() === key) {
      const audio = drumPad.querySelector("audio");
      playAndDisplay(audio, key);
    }
    return;
  });
});
