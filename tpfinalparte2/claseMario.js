class Mario {

  constructor (x, y, imagen,marioGanas,marioPierdes) {
    //posicion e imagenes
    this.x = x;
    this.y = y;
    this.ancho=72;
    this.alto=130;
    this.imagen = imagen;
    this.marioGanas=marioGanas;
    this.marioPierdes=marioPierdes;

    //animacion de caminar y orientacion
    this.pose = 0;
    this.contador = 0;
    this.miraDerecha=true

      //animacion ganar
      this.poseGanar=0;
    this.contadorGanar=0;

    //animacion perder
    this.posePerder=0;
    this.contadorPerder=0;
  }

  dibujarMario () {
    if (!this.miraDerecha) {
      push();
      translate(this.x +72, this.y);
      scale(-1, 1);
      image (this.imagen[this.pose], 0, 0, this.ancho, this.alto);
      pop();
    } else {
      image (this.imagen[this.pose], this.x, this.y, this.ancho, this.alto);
    }
  }

  moverMario() {
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 5;
      this.miraDerecha=false;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += 5; //velocidad del personaje
      this.miraDerecha=true;
    }

    if (this.x < 0) {    //para que no se salga del margen
      this.x = 0;       // de la pantalla del lado izq
    }

    if (this.x > width - this.ancho) {     //para que no se salga del margen
      this.x = width - this.ancho;        // de la pantalla del lado derecho
    }

    if (keyIsDown (LEFT_ARROW) || keyIsDown (RIGHT_ARROW) ) {

      if (this.pose === 0) {
        this.pose = 0;
      }

      this.contador++;

      if (this.contador >= 8) {
        this.pose++


          if (this.pose>3) {
          this.pose = 1;
        }

        this.contador = 0;
      }
    } else {
      this.pose = 0;
      this.contador = 0;
    }
  }

  animarGanar() {
    image(this.marioGanas[this.poseGanar], this.x, this.y, 72, 130);
    this.contadorGanar++;

    if (this.contadorGanar>=30) {
      this.poseGanar++;
      this.contadorGanar=0;
    }
  }

  animarPerder() {
    image(this.marioPierdes[this.posePerder], this.x, this.y, 72, 130);
    this.contadorPerder++;

    if (this.contadorPerder>=30) {
      this.posePerder++;
      this.contadorPerder=0;
    }
  }
}
