// Airspace.js
import Coordinate from './Coordinate.js';

export default class Airspace {
  constructor(bottomLeft, topRight) {
    if (
      !(bottomLeft instanceof Coordinate) ||
      !(topRight instanceof Coordinate)
    ) {
      throw new TypeError(
        'bottomLeft and topRight must be Coordinate instances.'
      );
    }
    this.bottomLeft = bottomLeft;
    this.topRight = topRight;
  }

  containsCoordinate(location) {
    const xRange = [this.bottomLeft.getX(), this.topRight.getX()];
    const yRange = [this.bottomLeft.getY(), this.topRight.getY()];
    const islocationXWithinAirspace =
      location.getX() >= xRange[0] && location.getX() <= xRange[1];
    const islocationYWithinAirspace =
      location.getY() >= yRange[0] && location.getY() <= yRange[1];

    return islocationXWithinAirspace && islocationYWithinAirspace;
  }
}
