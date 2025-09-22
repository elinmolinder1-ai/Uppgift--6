


//My jest test
const toUpperCase = require('../toUpperCase');

describe("Jest Test - Testing function toUpperCase", () => {
  test("Konvertera gemener till versaler", () => {
    expect(toUpperCase("hej")).toBe("HEJ");
  });
}); 