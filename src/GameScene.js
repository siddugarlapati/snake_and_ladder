import Phaser from 'phaser';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
    this.buildings = [];
  }

  preload() {
    // Create simple colored rectangles as building sprites
    this.createBuildingTextures();
  }

  create() {
    const { width, height } = this.cameras.main;
    
    // Background
    this.add.rectangle(0, 0, width, height, 0x87CEEB).setOrigin(0);
    
    // Grid
    this.gridSize = 50;
    this.cols = Math.floor(width / this.gridSize);
    this.rows = Math.floor(height / this.gridSize);
    
    this.drawGrid();
    
    // Restore saved buildings
    const saved = this.registry.get('cityData');
    if (saved && saved.length > 0) {
      saved.forEach(building => {
        this.placeBuilding(building.x, building.y, building.type, false);
      });
    }
  }

  createBuildingTextures() {
    const graphics = this.add.graphics();
    
    // House
    graphics.fillStyle(0xFF6B6B);
    graphics.fillRect(0, 0, 40, 40);
    graphics.generateTexture('house', 40, 40);
    graphics.clear();
    
    // Tree
    graphics.fillStyle(0x51CF66);
    graphics.fillCircle(20, 20, 20);
    graphics.generateTexture('tree', 40, 40);
    graphics.clear();
    
    // Road
    graphics.fillStyle(0x495057);
    graphics.fillRect(0, 0, 40, 40);
    graphics.generateTexture('road', 40, 40);
    graphics.clear();
    
    // Lake
    graphics.fillStyle(0x339AF0);
    graphics.fillCircle(20, 20, 20);
    graphics.generateTexture('lake', 40, 40);
    graphics.clear();
    
    // School
    graphics.fillStyle(0xFCC419);
    graphics.fillRect(0, 0, 40, 40);
    graphics.generateTexture('school', 40, 40);
    graphics.clear();
    
    // Park
    graphics.fillStyle(0x94D82D);
    graphics.fillRect(0, 0, 40, 40);
    graphics.generateTexture('park', 40, 40);
    graphics.clear();
  }

  drawGrid() {
    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0xCCCCCC, 0.3);
    
    for (let i = 0; i <= this.cols; i++) {
      graphics.lineBetween(
        i * this.gridSize, 0,
        i * this.gridSize, this.rows * this.gridSize
      );
    }
    
    for (let i = 0; i <= this.rows; i++) {
      graphics.lineBetween(
        0, i * this.gridSize,
        this.cols * this.gridSize, i * this.gridSize
      );
    }
  }

  addBuilding() {
    const types = ['house', 'tree', 'road', 'lake', 'school', 'park'];
    const type = Phaser.Utils.Array.GetRandom(types);
    
    // Find empty spot
    let x, y, attempts = 0;
    do {
      x = Phaser.Math.Between(0, this.cols - 1);
      y = Phaser.Math.Between(0, this.rows - 1);
      attempts++;
    } while (this.isOccupied(x, y) && attempts < 100);
    
    if (attempts < 100) {
      this.placeBuilding(x, y, type, true);
    }
  }

  placeBuilding(gridX, gridY, type, animate = true) {
    const x = gridX * this.gridSize + this.gridSize / 2;
    const y = gridY * this.gridSize + this.gridSize / 2;
    
    const building = this.add.sprite(x, y, type);
    
    if (animate) {
      building.setScale(0);
      this.tweens.add({
        targets: building,
        scale: 1,
        duration: 500,
        ease: 'Back.easeOut'
      });
    }
    
    this.buildings.push({ x: gridX, y: gridY, type, sprite: building });
    
    // Save to registry
    this.registry.set('cityData', this.buildings.map(b => ({
      x: b.x,
      y: b.y,
      type: b.type
    })));
  }

  isOccupied(gridX, gridY) {
    return this.buildings.some(b => b.x === gridX && b.y === gridY);
  }
}
