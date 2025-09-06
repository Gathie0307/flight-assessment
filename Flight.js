// Flight.js
import Coordinate from './Coordinate.js';
import Airspace from './Airspace.js';

export default class Flight {
  constructor(
    departureAerodrome,
    arrivalAerodrome,
    departureTime,
    arrivalTime,
    location,
    airspace
  ) {
    if (!(location instanceof Coordinate)) {
      throw new TypeError('location must be a Coordinate instance');
    }
    if (!(airspace instanceof Airspace)) {
      throw new TypeError('airspace must be an Airspace instance');
    }

    this.departureAerodrome = departureAerodrome;
    this.arrivalAerodrome = arrivalAerodrome;
    this.departureTime =
      departureTime instanceof Date ? departureTime : new Date(departureTime);
    this.arrivalTime =
      arrivalTime instanceof Date ? arrivalTime : new Date(arrivalTime);
    this.location = location;
    this.airspace = airspace;
  }

  getArrivalAerodrome() {
    return this.arrivalAerodrome;
  }

  getArrivalTime() {
    return this.arrivalTime.toISOString();
  }

  getDepartureAerodrome() {
    return this.departureAerodrome;
  }

  getDepartureTime() {
    return this.departureTime.toISOString();
  }

  getCurrentLocation() {
    return `(${this.location.x},${this.location.y})`;
  }

  isInAirspace() {
    return this.airspace.containsCoordinate(this.location);
  }

  getInfo() {
    return `
      Flight Information:
      -------------------
      From: ${this.getDepartureAerodrome()}
      To: ${this.getArrivalAerodrome()}
      Departure Time: ${this.getDepartureTime()}
      Arrival Time: ${this.getArrivalTime()}
      Current Location: ${this.getCurrentLocation()}
      In Airspace: ${this.isInAirspace() ? 'Yes' : 'No'}
      `;
  }
}
