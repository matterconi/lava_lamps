import p5 from 'p5';
import { Circle } from './Circle';
import { MarchingSquares } from './MarchingSquares';

export const Sketch = (p: p5) => {
  const gridSize = 1;
  let circles: Circle[] = [];
  let grid: { x: number; y: number }[][] = [];
  let marchingSquares: MarchingSquares;

  p.setup = () => {
    p.createCanvas(400, 400);
    
    // Inizializza il sistema di marching squares
    marchingSquares = new MarchingSquares(p, gridSize);

    // crea cerchi casuali
    for (let i = 0; i < 5; i++) {
      const r = p.random(10, 50);
      circles.push(new Circle(p, p.random(r, p.width - r), p.random(r, p.height - r), r));
    }

    // crea griglia 2D
    const cols = Math.ceil(p.width / gridSize) + 1;
    const rows = Math.ceil(p.height / gridSize) + 1;
    for (let i = 0; i < cols; i++) {
      grid[i] = [];
      for (let j = 0; j < rows; j++) {
        grid[i][j] = { x: i * gridSize, y: j * gridSize };
      }
    }
  };

  p.draw = () => {
    p.background(220);

    // disegna e muovi cerchi
    for (const c of circles) {
      c.draw();
	  c.move();
    }

    const cols = grid.length;
    const rows = grid[0].length;

    // calcolo accumulo per ogni punto della griglia
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const gx = grid[i][j].x;
        const gy = grid[i][j].y;

        let val = 0;
        for (let k = 0; k < circles.length; k++) {
          const c = circles[k];
          const dx = gx - c.x;
          const dy = gy - c.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0) { // Evita divisione per zero
            val += (c.r * c.r) / distSq;
          }
        }
      }
    }

    // Disegna i contorni usando marching squares
    marchingSquares.drawContours(grid, circles);
  };
};