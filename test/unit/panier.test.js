const { expect } = require("chai");
const { verifierQuantite, calculerTotal } = require("../../src/panier");

describe("Panier – verifierQuantite", () => {
  const STOCK = 12;

  it("TC01 – refuse la quantité 0", () => {
    expect(() => verifierQuantite(0, STOCK)).to.throw(RangeError, "entier positif");
  });

  it("TC02 – accepte la quantité 1", () => {
    expect(() => verifierQuantite(1, STOCK)).to.not.throw();
  });

  it("TC03 – accepte la quantité 12", () => {
    expect(() => verifierQuantite(12, STOCK)).to.not.throw();
  });

  it("TC04 – refuse la quantité 13 (stock insuffisant)", () => {
    expect(() => verifierQuantite(13, STOCK)).to.throw(RangeError, "Stock insuffisant");
  });
});

describe("Panier – calculerTotal", () => {
  let tajines;

  beforeEach(() => {
    tajines = { price: 250, quantity: 2 };
  });

  it("applique RAMADAN20 (−20 %)", () => {
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20"] });
    expect(total).to.equal(435);
  });

  it("TC05 – facture la livraison sous 1 000 MAD", () => {
    const total = calculerTotal([tajines], { ville: "Rabat" });
    expect(total).to.equal(535);
  });

  it("TC06 – offre la livraison dès 1 000 MAD", () => {
    tajines.quantity = 4;
    const total = calculerTotal([tajines], { ville: "Rabat" });
    expect(total).to.equal(1000);
  });

  it("TC07 – n'applique RAMADAN20 qu'une seule fois", () => {
    const total = calculerTotal([tajines], { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] });
    expect(total).to.equal(435);
  });
});
