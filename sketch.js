//Arianna Diaz-Celon, Entrega Final, Video de Musica

let miCancion;
let miNovelon;
let miAmp;
let miAmp2;
let misDatos;
let fondo1;
let mountains;
let bird;
let crow;
let boat;
let maiz;
let avena;
let final;
let posXboat;
let posXbird;
let speedX = -2; //Empieza mover a la izquierda
let birdScale = 1.0;
let speedX2 = -1;
let vecesReproducida = 0;

function preload() {
  miCancion = loadSound("assets/cancion.mp3");
  miNovelon = loadSound("assets/miNovelon.mp3");

  fondo1 = loadImage("assets/fondo2.png");
  mountains = loadImage("assets/Mountains.png");
  bird = loadImage("assets/bird1.png");
  boat = loadImage("assets/boat.png");
  maiz = loadImage("assets/miaz.png");
  crow = loadImage("assets/crow.png");
  avena = loadImage("assets/Avena.png");
  final = loadImage("assets/final.png");
}

function setup() {
  createCanvas(600, 600);

  miAmp = new p5.Amplitude();
  miAmp.setInput(miCancion);

  miAmp2 = new p5.Amplitude();
  miAmp2.setInput(miNovelon);

  misDatos = new p5.FFT();

  miCancion.onended(cuandoTermine);

  vecesReproducida = 1;
  miCancion.play();
  miCancion.amp(1);

  miNovelon.onended(subirMusica);
  // Reproducir mi cancion 2 veces
  function cuandoTermine() {
    if (vecesReproducida < 2) {
      vecesReproducida++;
      miCancion.play();
    }
  }

  posXbird = width;
  posXboat = width;

  function mousePressed(){
    userStartsAudio()
  }
  
  }

function draw() {
  background(164, 166, 80);

  let miOnda = misDatos.waveform();

  image(fondo1, 0, 0, width, height);

  // Sunset
  if (
    miCancion.currentTime() > 1 &&
    miCancion.currentTime() < 22 &&
    vecesReproducida === 1
  ) {
    let tam = map(miAmp.getLevel(), 0, 0.6, 20, 400);
    let sunY = map(miCancion.currentTime(), 1, 21, 10, 500);

    // cambio de colores
    let startColor = color(219, 194, 68);
    let endColor = color(249, 122, 93);

    // 1-22 es el tiempo de cambiar el color
    let colorProgress = map(miCancion.currentTime(), 1, 21, 0, 1);
    let sunColor = lerpColor(startColor, endColor, colorProgress);

    fill(sunColor);
    noStroke();
    ellipse(300, sunY, tam, tam);
  }

  // Montañas originales
  let mountainY = 0;

  if (
    miCancion.currentTime() > 23 &&
    miCancion.currentTime() < 60 &&
    vecesReproducida === 1
  ) {
    // la montaña esta moviento entre 23-28

    mountainY = map(miCancion.currentTime(), 23, 28, 0, height);
    if (mountainY > height) {
      mountainY = height;
    }
    //mantener montañas afuera durante la segunda canción
  } else if (vecesReproducida >= 2) {
    mountainY = height;
  }
  if (miCancion.currentTime() < 60) {
    image(mountains, 0, mountainY, width, height);
  }

  // Onda's en el mar entre 24 y 60
  if (
    miCancion.currentTime() > 24 &&
    miCancion.currentTime() < 60 &&
    vecesReproducida === 1
  ) {
    for (let i = 0; i < miOnda.length; i = i + 1) {
      let tam = map(miOnda[i], 0.0, 1.0, 0, height / 4);
      fill(249, 122, 93, 127);
      noStroke();
      rect(i * 4, 512, 4, tam);
    }
  }

  // Barco desde 35-48
  if (
    miCancion.currentTime() > 35 &&
    miCancion.currentTime() < 48 &&
    vecesReproducida === 1
  ) {
    push();
    translate(posXboat, 488);

    imageMode(CENTER);
    image(boat, 0, 0, 150, 100);
    pop();

    //Para mover el barco
    posXboat = posXboat + speedX2;
  }

  // Maiz subiendo
  if (millis() > 45000) {
    // entre 45-55 segundos, subiendo desde 600-10
    let maizY = map(millis(), 45000, 55000, 600, 10);
    if (maizY < 10) {
      maizY = 10;
    }
    image(maiz, 0, maizY, 600, 600);
  }

  //Pajaro cruzando la pantalla

  if (miNovelon.isPlaying() === false) {
    let level = miAmp.getLevel();
    let birdW = (300 + 200 * level) * birdScale;
    let birdH = (300 + 200 * level) * birdScale;

    push();
    translate(posXbird, height / 4); // Mover el posición original

    // Flip horizontal
    if (speedX > 0) {
      scale(-1, 1);
    }

    imageMode(CENTER);
    image(bird, 0, 0, birdW, birdH);
    pop();

    // Movimiento
    posXbird = posXbird + speedX;

    // Bounce y crecer
    if (posXbird < 0 || posXbird > width) {
      speedX = speedX * -1; // cambiar dirección
      birdScale = birdScale + 0.5; // creciendo cada vez
    }
  }

  // Empezar Novelon a las 58 segundos
  if (millis() > 58000 && millis() < 61000 && miNovelon.isPlaying() === false) {
    miNovelon.play();
    miNovelon.amp(2.5);
  }

  //Cambiar de volumen por miCancion durante miNovelon
  if (miNovelon.isPlaying()) {
    miCancion.amp(0.1, 1.5);
  } else if (millis() >= 61000) {
    miCancion.amp(1, 1.5);
  }

  if (miNovelon.isPlaying()) {
    let tam2 = map(miAmp2.getLevel(), 0, 0.5, 30, 250);

    stroke(249, 122, 93, 180);
    strokeWeight(1.5);
    fill(249, 122, 93, 60);
    ellipse(380, 180, tam2, tam2);
    noStroke();
  }
  
  //Pajaro grande aterrizó
  if (miNovelon.isPlaying()) {
    imageMode(CORNER);
    image(crow, 130, -75, 600, 600);
  }

  //Venado
  if (millis() > 79000) {
    let avenaAlpha = map(millis(), 79000, 95000, 0, 255);
    if (avenaAlpha > 255) {
      avenaAlpha = 255;
    }

    tint(255, avenaAlpha);
    imageMode(CENTER);
    image(avena, 300, 300, 600, 600);
    imageMode(CORNER);
    noTint();
  }

  //la imagen final aparece gradualmente
  if (millis() > 112000) {
    let finalAlpha = map(millis(), 112000, 125000, 0, 255);
    if (finalAlpha > 255) {
      finalAlpha = 255;
    }

    tint(255, finalAlpha);
    imageMode(CENTER);
    image(final, 300, 300, 600, 600);
    imageMode(CORNER);
    noTint();
  }

  //re-empezar el pajaro volando
  if (millis() > 125000) {
    let level = miAmp.getLevel();
    let birdW = (300 + 200 * level) * birdScale;
    let birdH = (300 + 200 * level) * birdScale;

    push();
    translate(posXbird, height / 4);

    if (speedX > 0) {
      scale(-1, 1);
    }

    imageMode(CENTER);
    image(bird, 0, 0, birdW, birdH);
    pop();

    posXbird = posXbird + speedX;

    if (posXbird < 0 || posXbird > width) {
      speedX = speedX * -1;
      birdScale = birdScale + 0.5;
    }
  }

  // Final pantalla y el fin de la musica
  if (millis() > 154000) {
    let fadeAlpha = map(millis(), 154000, 156000, 0, 255);
    if (fadeAlpha > 255) {
      fadeAlpha = 255;
    }

    let vol = map(millis(), 154000, 156000, 1, 0);
    if (vol < 0) {
      vol = 0;
    }

    //musica
    if (miCancion.isPlaying()) {
      miCancion.amp(vol);
    }

    //color de pantalla
    rectMode(CORNER);
    noStroke();
    fill(246, 237, 180, fadeAlpha);
    rect(0, 0, width, height);
  }

  // deten la cancion a 156000 millis
  if (millis() >= 156000 && miCancion.isPlaying()) {
    miCancion.stop();
  }
}
function subirMusica() {
  miCancion.amp(1, 1.5); //fade up el volumen de la música
}
