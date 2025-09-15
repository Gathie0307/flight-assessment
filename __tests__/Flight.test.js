const Flight = require('../Flight.js');
const Airspace = require('../Airspace.js');
const Coordinate = require('../Coordinate.js');

describe(' Test for Flight class', () => {
  test('create flight class instances', () => {
    const currentLocation = new Coordinate(-63.61, -38.41);
    const europeAirspace = new Airspace( new Coordinate(-10.0, 34.5), new Coordinate(31.5, 71.0));
    const flight = new Flight(
      'LHR',
      'JFK',
      '2025-09-05T14:00:00Z',
      '2025-09-05T10:00:00Z',
      currentLocation,
      europeAirspace
    );
  });
});
