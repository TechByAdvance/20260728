function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(240, 240, 240, 20);
  noStroke();
  fill(0, random(128, 255), random(240, 255));
  circle(random(400), random(400), random(20));
  circle(random(400), random(400), random(20));
}
