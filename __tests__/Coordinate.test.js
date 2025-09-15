const Coordinate = require("../Coordinate.js")

describe('Coordinate class', () => {

});

describe('check if construtor is called ', () => {
  const location = new Coordinate(-180, 90);

  test('create coordinate instance ', () => {
    expect(location).toEqual({ x: -180, y: 90 });
  });

  test('throw error when x and y are invalid', () => {
    expect(() => new Coordinate(-190, 10)).toThrow('Invalid X Coordinates');
    expect(() => new Coordinate(-180, 100)).toThrow('Invalid Y Coordinates');
  });

  test('test x and y of Coordinates', () => {
    expect(location.getX()).toBe(-180);
    expect(location.getY()).toBe(90);
  });

  test('test if getX and getY functions are called', () => {
    location.getX = jest.fn();
    location.getY = jest.fn();

    location.getY();
    location.getX();

    expect(location.getX).toHaveBeenCalled();
    expect(location.getY).toHaveBeenCalled();

  });
});
