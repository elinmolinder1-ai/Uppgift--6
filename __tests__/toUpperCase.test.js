//My jest test
const toUpperCase = require('../toUpperCase');

describe("Jest Test - Testing function toUpperCase", () => {
  test("Konvertera små bokstäver till stora bokstäver", () => {
    expect(toUpperCase("hallå")).toBe("HALLÅ");
  });
}); 