// Coordinate.js

export default class Coordinate {
  constructor(x, y) {
    if (x < -180 || x > 180) {
      throw new RangeError('X must be between -180 and 180.');
    }
    if (y < -90 || y > 90) {
      throw new RangeError('Y must be between -90 and 90.');
    }
    this.x = x;
    this.y = y;
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }
}
