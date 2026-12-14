const fs = require("fs");
const path = require("path");
const { add, greet } = require("../src/app");

describe("add()", () => {
  test("do numbers jorta hai", () => {
    expect(add(2, 3)).toBe(5);
  });
});

describe("greet()", () => {
  test("naam ke sath greet karta hai", () => {
    expect(greet("Asjad")).toBe("Hello, Asjad!");
  });
  test("naam na ho to default greeting", () => {
    expect(greet()).toBe("Hello, World!");
  });
});

describe("public/index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"), "utf8");
  test("page maujood hai aur us mein <h1> hai", () => {
    expect(html).toMatch(/<h1[^>]*>.+<\/h1>/);
  });
});
