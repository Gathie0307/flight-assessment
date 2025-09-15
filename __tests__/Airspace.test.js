const Coordinate =  require("../Coordinate")
const Airspace = require("../Airspace")


describe("add test to check airspace class",() => {
  test("check if instances are created",() => {
    const coords_1 = new Coordinate(-160,  -70)
    const coords_2 = new Coordinate(100, 80)
    const airspace = new Airspace(coords_1, coords_2);

  })
})
