import Coordinate from './Coordinate.js';
import Airspace from './Airspace.js';
import Flight from './Flight.js';

const departureAerodrome = 'LHR';
const arrivalAerodrome = 'JFK';
const departureTime = '2025-09-05T14:00:00Z';
const arrivalTime = '2025-09-05T10:00:00Z';

const europeBottomLeft = new Coordinate(-10.0, 34.5); // Europe bottom left
const europeTopRight = new Coordinate(31.5, 71.0); // Europe top right
const europeAirspace = new Airspace(europeBottomLeft, europeTopRight);

const flightFirstLocation = new Coordinate(-3.7, 40.4); // Madrid, Spain
const flightSecondLocation = new Coordinate(-74.0, 40.7); // New York

const flight = new Flight(
  departureAerodrome,
  arrivalAerodrome,
  departureTime,
  arrivalTime,
  flightFirstLocation,
  europeAirspace
);

console.log(flight.getInfo());
console.log(flight.isInAirspace(europeAirspace))
flight.location = flightSecondLocation;
console.log(flight.getInfo());
