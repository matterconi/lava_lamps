import p5 from 'p5';

export class Circle {
  x: number;
  y: number;
  r: number;
  color: p5.Color;
  p: p5;
  vx: number;
  vy: number;

  constructor(p: p5, x: number, y: number, r: number, color?: p5.Color) {
    this.p = p;
    this.x = x;
    this.y = y;
    this.r = r;
    this.color = color || p.color(255, 0, 0, 150);

    // velocità casuale iniziale
    this.vx = p.random(-2, 2);
    this.vy = p.random(-2, 2);
  }

  draw() {
    this.p.noStroke();
    this.p.ellipse(this.x, this.y, this.r * 2, this.r * 2);
  }

  move() {
    // aggiorna posizione
    this.x += this.vx;
    this.y += this.vy;

    // rimbalzo sui bordi orizzontali
    if (this.x - this.r < 0 || this.x + this.r > this.p.width) {
      this.vx *= -1;
      this.x = this.p.constrain(this.x, this.r, this.p.width - this.r);
    }

    // rimbalzo sui bordi verticali
    if (this.y - this.r < 0 || this.y + this.r > this.p.height) {
      this.vy *= -1;
      this.y = this.p.constrain(this.y, this.r, this.p.height - this.r);
    }
  }

  setPosition(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  setRadius(r: number) {
    this.r = r;
  }
}
