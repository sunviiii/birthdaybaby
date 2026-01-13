const CORRECT_KEY = "i love you";

let lockMusicStarted = false;

function startLockMusic() {
  if (!lockMusicStarted) {
    const music = document.getElementById("lockMusic");
    music.volume = 0.6;
    music.play().catch(() => {});
    lockMusicStarted = true;
  }
}

function checkKey() {
  startLockMusic(); // 🔥 start lock music on first interaction

  const inputEl = document.getElementById("keyInput");
  const input = inputEl.value.trim().toLowerCase();
  inputEl.value = "";

  const msg = document.querySelector(".message");

  if (!input) {
    msg.innerText = "say something first, pretty 🫶";
    return;
  }

  if (input === CORRECT_KEY) {
    msg.innerText = "HAPPY BIRTHDAY ✨";

    const lockMusic = document.getElementById("lockMusic");
    lockMusic.pause();
    lockMusic.currentTime = 0;

    setTimeout(() => {
      document.getElementById("lockScreen").classList.remove("active");
      document.getElementById("birthdayPage").classList.add("active");

      const music = document.getElementById("bgMusic");
      music.muted = false;
      music.volume = 1;
      music.play();
    }, 2500);

    return;
  }

  if (input === "011405") {
    msg.innerText = "hehehe i changed it already😂🤍";
    return;
  }

  // cute auto replies
  const words = input.split(/\s+/);
  const keyword = words[Math.floor(Math.random() * words.length)];

  const openers = ["hmm", "hey", "okay wait", "aww", "hehe"];
  const middles = [
    `that "${keyword}" caught my attention`,
    `you really said "${keyword}"`,
    `that’s kinda cute`,
    `you’re distracting me`
  ];
  const endings = [
    "but nope, still not the pass pretty 🤍",
    "focus baby, guess the pass na 😭",
    "nice try… not yet 😌",
    "again again, you’ll get it 🫶"
  ];

  msg.innerText =
    `${openers[Math.floor(Math.random() * openers.length)]}… ` +
    `${middles[Math.floor(Math.random() * middles.length)]}, ` +
    `${endings[Math.floor(Math.random() * endings.length)]}`;

  setTimeout(() => {
    msg.innerText = "";
  }, 4000);
}