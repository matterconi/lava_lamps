import p5 from 'p5';

export interface GridPoint {
  x: number;
  y: number;
  value: number;
}

export class MarchingSquares {
  private p: p5;
  private gridSize: number;
  
  constructor(p: p5, gridSize: number) {
    this.p = p;
    this.gridSize = gridSize;
  }

  // Funzione principale per disegnare tutti i contorni
  drawContours(grid: { x: number; y: number }[][], circles: any[]) {
    const cols = grid.length;
    const rows = grid[0].length;

    // Prima calcoliamo tutti i valori e li memorizziamo
    const values: number[][] = [];
    for (let i = 0; i < cols; i++) {
      values[i] = [];
      for (let j = 0; j < rows; j++) {
        values[i][j] = this.calculateValueAtPoint(grid[i][j].x, grid[i][j].y, circles);
      }
    }

    // Disegna le forme della lava come forme continue
    this.drawLavaShapes(grid, values, circles);
  }

  // Disegna le forme riempite della lava come forme continue
  private drawLavaShapes(grid: { x: number; y: number }[][], values: number[][], circles: any[]) {
    // Disegna le forme riempite con colore uniforme
    this.drawUniformShapes(grid, values);
    
    // Poi disegna i contorni lisci
    this.drawSmoothContours(grid, values);
  }

  // Disegna le forme con colore uniforme
  private drawUniformShapes(grid: { x: number; y: number }[][], values: number[][]) {
    const cols = grid.length;
    const rows = grid[0].length;

    // Colore uniforme per la lava
    this.p.fill(255, 100, 30); // Arancione/rosso lava senza trasparenza
    this.p.noStroke();

    // Disegna forme continue usando beginShape/endShape
    this.p.beginShape();
    let hasVertices = false;

    // Trova tutti i punti che sono dentro (valore >= 1) e crea forme continue
    for (let i = 0; i < cols - 1; i++) {
      for (let j = 0; j < rows - 1; j++) {
        // Controlla se questa cella ha punti dentro
        const cellHasInside = values[i][j] >= 1 || values[i+1][j] >= 1 || 
                             values[i][j+1] >= 1 || values[i+1][j+1] >= 1;
        
        if (cellHasInside) {
          // Disegna un rettangolo per ogni cella che contiene punti "dentro"
          const x1 = grid[i][j].x;
          const y1 = grid[i][j].y;
          const x2 = grid[i+1][j].x;
          const y2 = grid[i][j+1].y;
          
          this.p.rect(x1, y1, this.gridSize, this.gridSize);
        }
      }
    }
  }

  // Disegna contorni lisci usando solo le linee interpolate
  private drawSmoothContours(grid: { x: number; y: number }[][], values: number[][]) {
    const cols = grid.length;
    const rows = grid[0].length;

    // Contorno sottile e luminoso
    this.p.strokeWeight(1.5);
    this.p.stroke(255, 220, 100, 120);

    for (let i = 0; i < cols - 1; i++) {
      for (let j = 0; j < rows - 1; j++) {
        this.drawContourForCell(i, j, grid, values);
      }
    }
  }

  // Calcola il valore di accumulo per un punto specifico
  private calculateValueAtPoint(x: number, y: number, circles: any[]): number {
    let val = 0;
    for (const c of circles) {
      const dx = x - c.x;
      const dy = y - c.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > 0) { // Evita divisione per zero
        val += (c.r * c.r) / distSq;
      }
    }
    return val;
  }

  // Disegna il contorno per una singola cella
  private drawContourForCell(i: number, j: number, grid: { x: number; y: number }[][], values: number[][]) {
    // Prendi i 4 vertici della cella
    const f_tl = values[i][j];       // top-left
    const f_tr = values[i + 1][j];   // top-right
    const f_bl = values[i][j + 1];   // bottom-left
    const f_br = values[i + 1][j + 1]; // bottom-right

    // Crea una configurazione binaria (0-15)
    let config = 0;
    if (f_tl >= 1) config |= 1;      // bit 0
    if (f_tr >= 1) config |= 2;      // bit 1
    if (f_bl >= 1) config |= 4;      // bit 2
    if (f_br >= 1) config |= 8;      // bit 3

    // Se config è 0 o 15, non c'è contorno in questa cella
    if (config === 0 || config === 15) return;

    // Coordinate dei vertici della cella
    const x1 = grid[i][j].x;
    const y1 = grid[i][j].y;
    const x2 = grid[i + 1][j].x;
    const y2 = grid[i][j + 1].y;

    // Calcola i punti di intersezione interpolati per ogni lato
    const intersections: { [key: string]: p5.Vector | null } = {
      top: null,
      right: null,
      bottom: null,
      left: null
    };

    // Top edge: da (x1,y1) a (x2,y1)
    if ((f_tl < 1 && f_tr >= 1) || (f_tl >= 1 && f_tr < 1)) {
      const amt = (1 - f_tl) / (f_tr - f_tl);
      const px = this.p.lerp(x1, x2, amt);
      intersections.top = this.p.createVector(px, y1);
    }

    // Right edge: da (x2,y1) a (x2,y2)
    if ((f_tr < 1 && f_br >= 1) || (f_tr >= 1 && f_br < 1)) {
      const amt = (1 - f_tr) / (f_br - f_tr);
      const py = this.p.lerp(y1, y2, amt);
      intersections.right = this.p.createVector(x2, py);
    }

    // Bottom edge: da (x1,y2) a (x2,y2)
    if ((f_bl < 1 && f_br >= 1) || (f_bl >= 1 && f_br < 1)) {
      const amt = (1 - f_bl) / (f_br - f_bl);
      const px = this.p.lerp(x1, x2, amt);
      intersections.bottom = this.p.createVector(px, y2);
    }

    // Left edge: da (x1,y1) a (x1,y2)
    if ((f_tl < 1 && f_bl >= 1) || (f_tl >= 1 && f_bl < 1)) {
      const amt = (1 - f_tl) / (f_bl - f_tl);
      const py = this.p.lerp(y1, y2, amt);
      intersections.left = this.p.createVector(x1, py);
    }

    // Disegna linee basate sulla configurazione usando i punti interpolati
    this.drawLinesForConfigurationInterpolated(config, intersections);
  }

  // Disegna le linee appropriate per ogni configurazione usando punti interpolati
  private drawLinesForConfigurationInterpolated(
    config: number,
    intersections: { [key: string]: p5.Vector | null }
  ) {
    const { top, right, bottom, left } = intersections;

    switch (config) {
      case 1:  // Solo top-left dentro
      case 14: // Solo top-left fuori
        if (top && left) this.p.line(top.x, top.y, left.x, left.y);
        break;
        
      case 2:  // Solo top-right dentro
      case 13: // Solo top-right fuori
        if (top && right) this.p.line(top.x, top.y, right.x, right.y);
        break;
        
      case 3:  // Top-left e top-right dentro
      case 12: // Top-left e top-right fuori
        if (left && right) this.p.line(left.x, left.y, right.x, right.y);
        break;
        
      case 4:  // Solo bottom-left dentro
      case 11: // Solo bottom-left fuori
        if (left && bottom) this.p.line(left.x, left.y, bottom.x, bottom.y);
        break;
        
      case 5:  // Top-left e bottom-left dentro
      case 10: // Top-left e bottom-left fuori
        if (top && bottom) this.p.line(top.x, top.y, bottom.x, bottom.y);
        break;
        
      case 6:  // Top-right e bottom-left dentro (caso diagonale)
      case 9:  // Top-right e bottom-left fuori (caso diagonale)
        // Due linee separate
        if (top && right) this.p.line(top.x, top.y, right.x, right.y);
        if (left && bottom) this.p.line(left.x, left.y, bottom.x, bottom.y);
        break;
        
      case 7:  // Tutti tranne bottom-right dentro
      case 8:  // Solo bottom-right dentro
        if (right && bottom) this.p.line(right.x, right.y, bottom.x, bottom.y);
        break;
    }
  }
}