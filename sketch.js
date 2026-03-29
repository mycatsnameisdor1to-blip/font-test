let img;
let vid;
let points = [];
let t = 0;

function preload() {
  img = loadImage('type.png');
}

function setup() {
  createCanvas(950, 600);

  vid = createVideo(['softic.mp4']);
  vid.size(width, height);
  vid.loop();
  vid.hide();

  img.loadPixels();

  // оптимизация видео ! меньше точек
  for (let x = 0; x < img.width; x += 3) {
    for (let y = 0; y < img.height; y += 3) {
      let i = (x + y * img.width) * 4;
      if (img.pixels[i] > 200) {
        points.push(createVector(x, y));
      }
    }
  }
}

function draw() {
  // бэк
  image(vid, 0, 0, width, height);

  // затм
  fill(0, 50);
  noStroke();
  rect(0, 0, width, height);

  translate(width/2 - img.width/2, height/2 - img.height/2);

  let loop = 6.0;
  let time = (millis()/1000) % loop;
  let phase = time / loop * TWO_PI;
  let morph = 0.5 + 0.5 * sin(phase);

  stroke(255);
  strokeWeight(1.2);
  noFill();

  for (let p of points) {

    let nx = p.x * 0.01;
    let ny = p.y * 0.01;

    // флоу
    let flowX = (noise(nx, ny, t) - 0.5) * 40;
    let flowY = (noise(nx + 100, ny + 100, t) - 0.5) * 40;

    let x = p.x + flowX * (1.0 - morph);
    let y = p.y + flowY * (1.0 - morph);

    // нить
    let angle = noise(nx*2, ny*2, t) * TWO_PI;
    let len = 4;

    line(
      x,
      y,
      x + cos(angle)*len,
      y + sin(angle)*len
    );

    // ка пель ки
    if (noise(nx*5, ny*5, t) > 0.8) {
      noStroke();
      fill(255);
      ellipse(x, y, 2);
      stroke(255);
      noFill();
    }
  }

  t += 0.01;
  
  resetMatrix(); 

fill(255);
noStroke();

textAlign(CENTER, CENTER);
textSize(10);
textFont('Helvetica'); 

text("TEST FOR SOFTIC  @  ODNAVZOO", width / 2, height - 40);
  
}