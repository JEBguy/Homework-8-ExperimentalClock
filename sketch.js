function setup() {
  createCanvas(windowWidth, windowHeight);
}

let timeColor = [
  "black",
  "maroon",
  "darkred",
  "firebrick",
  "red",
  "salmon",
  "tomato",
  "orangered",
  "darkorange",
  "orange",
  "gold",
  "yellow",
  "lemonchiffon",
  "white",
  "lightblue",
  "skyblue",
  "cornflowerblue",
  "mediumslateblue",
  "slateblue",
  "blueviolet",
  "indigo",
  "darkslateblue",
  "navy",
  "midnightblue",
];

let dayImage = [
  "🐕",
  "🐈",
  "🐁",
  "🐖",
  "🐑",
  "🪿",
  "🐇",
  "🐅",
  "🐊",
  "🐘",
  "🦃",
  "🦌",
  "🦒",
  "🐛",
  "🦍",
  "🦩",
  "🐳",
  "🐍",
  "🐫",
  "🦐",
  "🐎",
  "🐄",
  "🐢",
  "🦂",
  "🦓",
  "🪼",
  "🦚",
  "🐙",
  "🦖",
  "🐉",
  "🐦‍🔥",
];

function createSecLoad(s) {
  noFill();
  rect(0, 50, windowWidth, 50);
  fill(0, 255, 0);
  rect(0, 50, (windowWidth / 60) * s, 50);
}

function createMinLoad(m) {
  noFill();
  rect(0, 150, windowWidth, 50);
  fill(0, 155, 0);
  rect(0, 150, (windowWidth / 60) * m, 50);
}

function createHourLoad(h) {
  noFill();
  rect(0, 250, windowWidth, 50);
  fill(0, 55, 0);
  rect(0, 250, (windowWidth / 24) * h, 50);
}

function backgroundColorImage(h, d, l) {
  background(timeColor[h]);
  textSize(100);
  text(dayImage[d], windowWidth / 2, l);
  textSize(32);
  text(dayImage[d], 425, 35)
}

function draw() {
  let s = second();
  let m = minute();
  let h = hour();
  let d = day();
  let imageLimit = 400;

  if (windowHeight / 1.5 > 400) {
    imageLimit = windowHeight / 1.5;
  } else {
    imageLimit = 400;
  }

  backgroundColorImage(h, d - 1, imageLimit);

  textSize(32);
  fill(200, 200, 200);
  stroke(0);
  strokeWeight(3);
  rect(0, 50, windowWidth, 250);
  text("L O A D I N G . . .", 10, 35);
  if (h < 12 && m < 10) {
    text(`${h}:0${m} AM`, 275, 35);
  } else if (h < 12 && m >= 10) {
    text(`${h}:${m} AM`, 275, 35);
  } else if (h >= 12 && m < 10) {
    text(`${h - 12}:0${m} PM`, 275, 35);
  } else if (h >= 12 && m >= 10) {
    text(`${h - 12}:${m} PM`, 275, 35);
  }

  createSecLoad(s);
  createMinLoad(m);
  createHourLoad(h);
}
